import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../lib/supabase";

import "../styles/Messages.css";

function Messages() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [conversationsLoading, setConversationsLoading] = useState(true);


    // -------------------------
    // LOAD CONVERSATIONS
    // -------------------------

    useEffect(() => {
        async function loadConversations() {
            try {
                setConversationsLoading(true);

                // Get logged-in user
                const {
                    data: { user: currentUser },
                    error: authError
                } = await supabase.auth.getUser();

                if (authError) throw authError;

                if (!currentUser) {
                    navigate("/login");
                    return;
                }


                // Get conversations where I am a member
                const {
                    data: memberships,
                    error: membershipError
                } = await supabase
                    .from("conversation_members")
                    .select("conversation_id")
                    .eq("user_id", currentUser.id);

                if (membershipError) throw membershipError;


                if (!memberships || memberships.length === 0) {
                    setConversations([]);
                    return;
                }


                const conversationIds = memberships.map(
                    item => item.conversation_id
                );


                // Get conversations
                const {
                    data: conversationData,
                    error: conversationError
                } = await supabase
                    .from("conversations")
                    .select("id, type, created_at")
                    .in("id", conversationIds);

                if (conversationError) throw conversationError;


                const finalConversations = [];


                // Get the other person + latest message
                for (const conversation of conversationData || []) {

                    const {
                        data: members,
                        error: membersError
                    } = await supabase
                        .from("conversation_members")
                        .select("user_id")
                        .eq("conversation_id", conversation.id);

                    if (membersError) throw membersError;


                    const otherMember = members?.find(
                        member => member.user_id !== currentUser.id
                    );

                    if (!otherMember) continue;


                    const {
                        data: otherUser,
                        error: userError
                    } = await supabase
                        .from("profiles")
                        .select("id, username, full_name, avatar")
                        .eq("id", otherMember.user_id)
                        .single();

                    if (userError) throw userError;


                    // Get latest message
                    const {
                        data: latestMessage,
                        error: messageError
                    } = await supabase
                        .from("messages")
                        .select("ciphertext, created_at")
                        .eq("conversation_id", conversation.id)
                        .order("created_at", { ascending: false })
                        .limit(1)
                        .maybeSingle();

                    if (messageError) throw messageError;


                    finalConversations.push({
                        id: conversation.id,
                        username: otherUser.username,
                        full_name: otherUser.full_name,
                        avatar: otherUser.avatar,
                        lastMessage: latestMessage?.ciphertext || "",
                        time: latestMessage?.created_at || conversation.created_at
                    });
                }


                // Newest conversations first
                finalConversations.sort(
                    (a, b) =>
                        new Date(b.time) - new Date(a.time)
                );


                setConversations(finalConversations);

            } catch (error) {

                console.error(
                    "Conversation loading error:",
                    error
                );

                setConversations([]);

            } finally {

                setConversationsLoading(false);

            }
        }


        loadConversations();

    }, [navigate]);


    // -------------------------
    // SEARCH USERS
    // -------------------------

    useEffect(() => {

        async function searchUsers() {

            if (search.trim() === "") {
                setUsers([]);
                return;
            }

            setLoading(true);

            const { data, error } = await supabase
                .from("profiles")
                .select("id, username, full_name, avatar")
                .or(
                    `username.ilike.%${search}%,full_name.ilike.%${search}%`
                )
                .limit(20);


            if (error) {

                console.error(
                    "User search error:",
                    error
                );

                setUsers([]);

            } else {

                setUsers(data || []);

            }

            setLoading(false);
        }


        searchUsers();

    }, [search]);


    // -------------------------
    // OPEN CHAT
    // -------------------------

    function openChat(username) {
        navigate(`/chat/${username}`);
    }


    // -------------------------
    // FORMAT TIME
    // -------------------------

    function formatTime(date) {

        if (!date) return "";

        const messageDate = new Date(date);
        const now = new Date();

        const difference =
            Math.floor(
                (now - messageDate) / 1000
            );

        if (difference < 60) {
            return "now";
        }

        if (difference < 3600) {
            return `${Math.floor(difference / 60)}m`;
        }

        if (difference < 86400) {
            return `${Math.floor(difference / 3600)}h`;
        }

        if (difference < 604800) {
            return `${Math.floor(difference / 86400)}d`;
        }

        return messageDate.toLocaleDateString();
    }


    return (

        <div className="messages-page">

            <div className="messages-container">

                <section className="messages-header">

                    <div>

                        <h1>
                            Messages
                        </h1>

                        <p>
                            Talk directly with people on Huddle.
                        </p>

                    </div>

                </section>


                {/* SEARCH */}

                <div className="messages-search">

                    <span>⌕</span>

                    <input
                        type="text"
                        placeholder="Search by username..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />

                </div>


                {/* SEARCH RESULTS */}

                {search.trim() !== "" && (

                    <section className="message-search-results">

                        <h3>
                            People
                        </h3>


                        {loading && (

                            <p className="no-users">
                                Searching...
                            </p>

                        )}


                        {!loading && users.map((user) => (

                            <button
                                className="message-user-result"
                                key={user.id}
                                onClick={() =>
                                    openChat(user.username)
                                }
                            >

                                <div className="message-avatar">

                                    {user.avatar ? (

                                        <img
                                            src={user.avatar}
                                            alt={user.full_name}
                                        />

                                    ) : (

                                        <div className="default-avatar">
                                            👤
                                        </div>

                                    )}

                                </div>


                                <div>

                                    <strong>
                                        {user.full_name}
                                    </strong>

                                    <span>
                                        @{user.username}
                                    </span>

                                </div>

                            </button>

                        ))}


                        {!loading &&
                            users.length === 0 && (

                                <p className="no-users">
                                    No user found.
                                </p>

                            )}

                    </section>

                )}


                {/* CONVERSATIONS */}

                {search.trim() === "" && (

                    <section className="conversation-list">

                        <h2>
                            Conversations
                        </h2>


                        {conversationsLoading && (

                            <p className="no-users">
                                Loading conversations...
                            </p>

                        )}


                        {!conversationsLoading &&
                            conversations.length === 0 && (

                                <div className="profile-empty">

                                    <h3>
                                        No conversations yet
                                    </h3>

                                    <p>
                                        Search for someone above to start
                                        a conversation.
                                    </p>

                                </div>

                            )}


                        {!conversationsLoading &&
                            conversations.map((conversation) => (

                                <button
                                    className="conversation-item"
                                    key={conversation.id}
                                    onClick={() =>
                                        openChat(conversation.username)
                                    }
                                >

                                    <div className="message-avatar">

                                        {conversation.avatar ? (

                                            <img
                                                src={conversation.avatar}
                                                alt={conversation.full_name}
                                            />

                                        ) : (

                                            <div className="default-avatar">
                                                👤
                                            </div>

                                        )}

                                    </div>


                                    <div className="conversation-info">

                                        <strong>
                                            {conversation.full_name}
                                        </strong>

                                        <span>
                                            {conversation.lastMessage ||
                                                "Start a conversation"}
                                        </span>

                                    </div>


                                    <small>
                                        {formatTime(
                                            conversation.time
                                        )}
                                    </small>

                                </button>

                            ))}

                    </section>

                )}

            </div>

        </div>

    );
}

export default Messages;