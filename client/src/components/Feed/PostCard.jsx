import { useNavigate } from "react-router-dom";


function PostCard({
    id,
    author,
    username,
    time,
    community,
    content,
    replies,
    likes
}) {

    const navigate = useNavigate();

    function openPost() {
        navigate(`/post/${id}`);
    }

    return (
        <article
            className="post-card"
            onClick={openPost}
        >
            <div className="post-header">

                <div className="post-avatar">
                    {author.charAt(0).toUpperCase()}
                </div>

                <div className="post-author">

                    <div className="author-line">

                        <h3>{author}</h3>

                        {community && (
                            <>
                                <span className="post-arrow">
                                    in &nbsp;
                                </span>

                                <span className="community-name">
                                    {community}
                                </span>
                            </>
                        )}

                    </div>

                    <span className="post-meta">
                        @{username} · {time}
                    </span>

                </div>

            </div>


            <p className="post-content">
                {content}
            </p>


            <div className="post-actions">

                <button type="button">
                    ♡ {likes}
                </button>

                <button type="button">
                    💬 {replies}
                </button>

            </div>

        </article>
    );
}

export default PostCard;