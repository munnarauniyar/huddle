import { useState } from "react";
import { useNavigate } from "react-router-dom";

import users from "../data/users";

import "../styles/Messages.css";

function Messages() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const [conversations] = useState([
        {
            username: "riya",
            lastMessage: "Are you going to the meetup?",
            time: "2m",
        },
        {
            username: "sujal",
            lastMessage: "Bro check this out 😂",
            time: "1h",
        },
        {
            username: "priyanka",
            lastMessage: "We need one more member.",
            time: "3h",
        },
    ]);

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.username}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="messages-page">

            <div className="messages-container">

                <section className="messages-header">

                    <div>
                        <h1>Messages</h1>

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

                        {filteredUsers.map((user) => (

                            <button
                                className="message-user-result"
                                key={user.id}
                                onClick={() =>
                                    navigate(
                                        `/chat/${user.username}`
                                    )
                                }
                            >

                                <div className="message-avatar">
                                    {user.avatar}
                                </div>

                                <div>

                                    <strong>
                                        {user.name}
                                    </strong>

                                    <span>
                                        @{user.username}
                                    </span>

                                </div>

                            </button>

                        ))}

                        {filteredUsers.length === 0 && (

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

                        {conversations.map((conversation) => {

                            const user = users.find(
                                (item) =>
                                    item.username ===
                                    conversation.username
                            );

                            if (!user) return null;

                            return (
                                <button
                                    className="conversation-item"
                                    key={conversation.username}
                                    onClick={() =>
                                        navigate(
                                            `/chat/${user.username}`
                                        )
                                    }
                                >

                                    <div className="message-avatar">
                                        {user.avatar}
                                    </div>


                                    <div className="conversation-info">

                                        <strong>
                                            {user.name}
                                        </strong>

                                        <span>
                                            {conversation.lastMessage}
                                        </span>

                                    </div>


                                    <small>
                                        {conversation.time}
                                    </small>

                                </button>
                            );
                        })}

                    </section>
                )}

            </div>

        </div>
    );
}

export default Messages;