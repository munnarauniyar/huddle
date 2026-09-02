import { useState, useRef, useLayoutEffect } from "react"; 
import { useNavigate, useParams } from "react-router-dom";

import users from "../data/users";

import "../styles/Chat.css";

function Chat() {

    const messagesEndRef = useRef(null);

    const { username } = useParams();

    const navigate = useNavigate();

    const user = users.find(
        (item) => item.username === username
    );

    const storageKey = `huddle-chat-${username}`;


    // -------------------------
    // MESSAGES
    // -------------------------

    const [messages, setMessages] = useState(() => {

        const savedMessages =
            localStorage.getItem(storageKey);

        if (savedMessages) {
            return JSON.parse(savedMessages);
        }

        return [];
    });


    const [message, setMessage] = useState("");


    // -------------------------
    // AUTO SCROLL
    // -------------------------

    useLayoutEffect(() => {
        const container = messagesEndRef.current?.parentElement;

        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }, [messages]);

    // -------------------------
    // USER NOT FOUND
    // -------------------------

    if (!user) {

        return (
            <div className="chat-page">

                <h2>
                    User not found
                </h2>

                <button
                    onClick={() => navigate("/chat")}
                >
                    Back to messages
                </button>

            </div>
        );

    }


    // -------------------------
    // SEND MESSAGE
    // -------------------------

    function sendMessage(event) {

        event.preventDefault();

        if (message.trim() === "") {
            return;
        }

        const newMessage = {

            id: Date.now(),

            sender: "munna",

            text: message.trim(),

            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),

        };


        const updatedMessages = [
            ...messages,
            newMessage,
        ];


        setMessages(updatedMessages);


        localStorage.setItem(
            storageKey,
            JSON.stringify(updatedMessages)
        );


        setMessage("");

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
                        {user.avatar}
                    </div>


                    <div className="chat-user-info">

                        <strong>
                            {user.name}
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

                            <div>
                                {user.avatar}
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
                                    item.sender === "munna"
                                        ? "message-row own"
                                        : "message-row"
                                }

                                key={item.id}
                            >

                                <div className="chat-bubble">

                                    <p>
                                        {item.text}
                                    </p>

                                    <small>
                                        {item.time}
                                    </small>

                                </div>

                            </div>

                        ))

                    )}


                    {/* AUTO SCROLL TARGET */}

                    <div ref={messagesEndRef} />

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
                        onChange={(event) =>
                            setMessage(event.target.value)
                        }
                    />

                    <button type="submit">
                        ➤
                    </button>

                </form>

            </div>

        </div>

    );
}

export default Chat;