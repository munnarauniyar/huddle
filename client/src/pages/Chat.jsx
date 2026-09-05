import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { supabase } from "../lib/supabase";

import "../styles/Chat.css";

function Chat() {

    const messagesEndRef = useRef(null);

    const { username } = useParams();
    const navigate = useNavigate();

    const [currentUser, setCurrentUser] = useState(null);
    const [user, setUser] = useState(null);
    const [conversation, setConversation] = useState(null);
    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");


    // -------------------------
    // LOAD CHAT
    // -------------------------

    useEffect(() => {

        async function loadChat() {

            try {

                setLoading(true);
                setError("");


                // -------------------------
                // GET AUTH USER
                // -------------------------

                const {
                    data: { user: authUser },
                    error: authError
                } = await supabase.auth.getUser();


                if (authError) {
                    throw authError;
                }

                if (!authUser) {
                    navigate("/login");
                    return;
                }


                setCurrentUser(authUser);


                // -------------------------
                // GET TARGET PROFILE
                // -------------------------

                const {
                    data: targetUser,
                    error: profileError
                } = await supabase
                    .from("profiles")
                    .select(
                        "id, username, full_name, avatar"
                    )
                    .eq("username", username)
                    .single();


                if (profileError) {
                    throw profileError;
                }


                setUser(targetUser);


                // -------------------------
                // DON'T CHAT WITH YOURSELF
                // -------------------------

                if (targetUser.id === authUser.id) {

                    setError(
                        "You cannot start a conversation with yourself."
                    );

                    return;
                }


                // -------------------------
                // FIND EXISTING CONVERSATION
                // -------------------------

                const {
                    data: myMemberships,
                    error: membershipError
                } = await supabase
                    .from("conversation_members")
                    .select("conversation_id")
                    .eq("user_id", authUser.id);


                if (membershipError) {
                    throw membershipError;
                }


                let existingConversation = null;


                if (
                    myMemberships &&
                    myMemberships.length > 0
                ) {

                    const conversationIds =
                        myMemberships.map(
                            (item) =>
                                item.conversation_id
                        );


                    const {
                        data: targetMemberships,
                        error: targetMembershipError
                    } = await supabase
                        .from("conversation_members")
                        .select("conversation_id")
                        .eq("user_id", targetUser.id)
                        .in(
                            "conversation_id",
                            conversationIds
                        );


                    if (targetMembershipError) {
                        throw targetMembershipError;
                    }


                    if (
                        targetMemberships &&
                        targetMemberships.length > 0
                    ) {

                        const sharedConversationId =
                            targetMemberships[0]
                                .conversation_id;


                        const {
                            data: existing,
                            error: conversationError
                        } = await supabase
                            .from("conversations")
                            .select("*")
                            .eq(
                                "id",
                                sharedConversationId
                            )
                            .single();


                        if (conversationError) {
                            throw conversationError;
                        }


                        existingConversation = existing;
                    }
                }


                // -------------------------
                // CREATE CONVERSATION
                // -------------------------

                if (!existingConversation) {

                    const {
                        data: newConversation,
                        error: createConversationError
                    } = await supabase
                        .from("conversations")
                        .insert({
                            type: "direct",
                        })
                        .select()
                        .single();


                    if (createConversationError) {
                        throw createConversationError;
                    }


                    const {
                        error: addMembersError
                    } = await supabase
                        .from("conversation_members")
                        .insert([
                            {
                                conversation_id:
                                    newConversation.id,

                                user_id:
                                    authUser.id,
                            },

                            {
                                conversation_id:
                                    newConversation.id,

                                user_id:
                                    targetUser.id,
                            },
                        ]);


                    if (addMembersError) {
                        throw addMembersError;
                    }


                    existingConversation =
                        newConversation;
                }


                setConversation(
                    existingConversation
                );


                // -------------------------
                // LOAD MESSAGES
                // -------------------------

                const {
                    data: existingMessages,
                    error: messagesError
                } = await supabase
                    .from("messages")
                    .select(`
                        id,
                        conversation_id,
                        sender_id,
                        ciphertext,
                        nonce,
                        encryption_version,
                        created_at
                    `)
                    .eq(
                        "conversation_id",
                        existingConversation.id
                    )
                    .order(
                        "created_at",
                        {
                            ascending: true
                        }
                    );


                if (messagesError) {
                    throw messagesError;
                }


                setMessages(
                    existingMessages || []
                );

            } catch (error) {

                console.error(
                    "Chat loading error:",
                    error
                );

                setError(
                    "Unable to load this conversation."
                );

            } finally {

                setLoading(false);

            }

        }


        loadChat();

    }, [username, navigate]);


    // -------------------------
    // AUTO SCROLL
    // -------------------------

    useLayoutEffect(() => {

        const container =
            messagesEndRef.current?.parentElement;

        if (container) {

            container.scrollTop =
                container.scrollHeight;

        }

    }, [messages]);


    // -------------------------
    // SEND MESSAGE
    // -------------------------

    async function sendMessage(event) {

        event.preventDefault();

        if (
            message.trim() === "" ||
            !conversation ||
            !currentUser ||
            sending
        ) {
            return;
        }


        const text = message.trim();

        setSending(true);


        try {

            const {
                data: newMessage,
                error
            } = await supabase
                .from("messages")
                .insert({
                    conversation_id:
                        conversation.id,

                    sender_id:
                        currentUser.id,

                    ciphertext:
                        text,

                    nonce:
                        "",

                    encryption_version:
                        1,
                })
                .select()
                .single();


            if (error) {
                throw error;
            }


            setMessages((previous) => [
                ...previous,
                newMessage,
            ]);


            setMessage("");


        } catch (error) {

            console.error("========== CHAT ERROR ==========");
            console.error("Message:", error.message);
            console.error("Code:", error.code);
            console.error("Details:", error.details);
            console.error("Hint:", error.hint);
            console.error("Full error:", error);
            console.error("================================");

            setError(
                error.message || "Unable to load this conversation."
            );

        }

    }


    // -------------------------
    // LOADING
    // -------------------------

    if (loading) {

        return (

            <div className="chat-page">

                <div className="chat-container">

                    <div className="chat-empty">

                        <h3>
                            Loading conversation...
                        </h3>

                    </div>

                </div>

            </div>

        );

    }


    // -------------------------
    // ERROR
    // -------------------------

    if (error || !user) {

        return (

            <div className="chat-page">

                <div className="chat-container">

                    <div className="chat-empty">

                        <h3>
                            {error || "User not found"}
                        </h3>

                        <button
                            onClick={() =>
                                navigate("/chat")
                            }
                        >
                            Back to messages
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // -------------------------
    // UI
    // -------------------------

    return (

        <div className="chat-page">

            <div className="chat-container">


                {/* HEADER */}

                <header className="chat-header">

                    <button
                        className="chat-back"
                        onClick={() =>
                            navigate("/chat")
                        }
                    >
                        ←
                    </button>


                    <div className="chat-user-avatar">

                        {user.avatar ? (

                            <img
                                src={user.avatar}
                                alt={user.full_name}
                            />

                        ) : (

                            "👤"

                        )}

                    </div>


                    <div className="chat-user-info">

                        <strong>
                            {user.full_name}
                        </strong>

                        <span>
                            @{user.username}
                        </span>

                    </div>

                </header>


                {/* MESSAGES */}

                <main className="chat-messages">

                    {messages.length === 0 ? (

                        <div className="chat-empty">

                            <div className="chat-empty-avatar">

                                {user.avatar ? (

                                    <img
                                        src={user.avatar}
                                        alt={user.full_name}
                                    />

                                ) : (

                                    "👤"

                                )}

                            </div>

                            <h3>
                                Start a conversation
                            </h3>

                            <p>
                                Say hello to @{user.username}
                            </p>

                        </div>

                    ) : (

                        messages.map((item) => (

                            <div
                                className={
                                    item.sender_id ===
                                        currentUser.id
                                        ? "message-row own"
                                        : "message-row"
                                }

                                key={item.id}
                            >

                                <div className="chat-bubble">

                                    <p>
                                        {item.ciphertext}
                                    </p>

                                    <small>

                                        {new Date(
                                            item.created_at
                                        ).toLocaleTimeString(
                                            [],
                                            {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            }
                                        )}

                                    </small>

                                </div>

                            </div>

                        ))

                    )}


                    <div
                        ref={messagesEndRef}
                    />

                </main>


                {/* INPUT */}

                <form
                    className="chat-input-area"
                    onSubmit={sendMessage}
                >

                    <input
                        type="text"
                        placeholder={`Message @${user.username}`}
                        value={message}
                        disabled={sending}
                        onChange={(event) =>
                            setMessage(
                                event.target.value
                            )
                        }
                    />

                    <button
                        type="submit"
                        disabled={sending}
                    >
                        {sending ? "..." : "➤"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Chat;