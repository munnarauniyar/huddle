import { useState } from "react";
import { useParams } from "react-router-dom";

function PostDetails() {

    const { postId } = useParams();

    const [replyText, setReplyText] = useState("");

    const [replies, setReplies] = useState([
        {
            id: 1,
            author: "Sujal",
            username: "sujal",
            content: "You should check some of the local developer communities.",
            time: "30m",
        },
        {
            id: 2,
            author: "Riya",
            username: "riya",
            content: "I know a good course. I can send you the details.",
            time: "15m",
        },
    ]);

    function handleReply(event) {

        event.preventDefault();

        if (replyText.trim() === "") {
            return;
        }

        const newReply = {
            id: Date.now(),
            author: "Munna Rauniyar",
            username: "munna",
            content: replyText,
            time: "just now",
        };

        setReplies((currentReplies) => [
            ...currentReplies,
            newReply,
        ]);

        setReplyText("");
    }

    return (
        <div className="post-details-page">

            <div className="post-details-container">

                <button
                    className="back-button"
                    onClick={() => window.history.back()}
                >
                    ← Back
                </button>


                <article className="post-detail-card">

                    <div className="post-detail-header">

                        <div className="post-detail-avatar">
                            M
                        </div>

                        <div>
                            <h3>Munna Rauniyar</h3>

                            <span>
                                @munna · 1h
                            </span>
                        </div>

                    </div>


                    <p className="post-detail-content">
                        Does anyone know a good place to learn React
                        in Birgunj?
                    </p>


                    <div className="post-detail-actions">

                        <button>
                            ♡ 8
                        </button>

                        <button>
                            💬 {replies.length}
                        </button>

                    </div>

                </article>


                <section className="replies-section">

                    <h2>
                        Replies
                    </h2>


                    {replies.map((reply) => (

                        <article
                            className="reply-card"
                            key={reply.id}
                        >

                            <div className="reply-avatar">
                                {reply.author
                                    .charAt(0)
                                    .toUpperCase()}
                            </div>


                            <div className="reply-content">

                                <div className="reply-author">

                                    <strong>
                                        {reply.author}
                                    </strong>

                                    <span>
                                        @{reply.username}
                                    </span>

                                    <span>
                                        · {reply.time}
                                    </span>

                                </div>


                                <p>
                                    {reply.content}
                                </p>

                            </div>

                        </article>

                    ))}

                </section>


                <form
                    className="reply-form"
                    onSubmit={handleReply}
                >

                    <input
                        type="text"
                        placeholder="Write a reply..."
                        value={replyText}
                        onChange={(event) =>
                            setReplyText(event.target.value)
                        }
                    />

                    <button type="submit">
                        Send
                    </button>

                </form>

            </div>

        </div>
    );
}

export default PostDetails;