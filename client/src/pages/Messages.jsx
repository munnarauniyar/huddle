import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../lib/supabase";

import "../styles/Messages.css";

function Messages() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);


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

                        <div className="profile-empty">

                            <h3>
                                No conversations yet
                            </h3>

                            <p>
                                Search for someone above to start
                                a conversation.
                            </p>

                        </div>

                    </section>

                )}

            </div>

        </div>

    );
}

export default Messages;