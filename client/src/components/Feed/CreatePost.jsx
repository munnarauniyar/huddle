import { useState } from "react";

function CreatePost({ onCreatePost, onClose }) {
    const [content, setContent] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (content.trim() === "") {
            return;
        }

        const newPost = {
            id: Date.now(),
            author: "Munna Rauniyar",
            username: "munna",
            time: "just now",
            content: content,
            replies: 0,
            likes: 0,
        };

        onCreatePost(newPost);

        setContent("");
        onClose();
    }

    return (
        <div className="composer-overlay">

            <div className="composer">

                <div className="composer-header">
                    <h2>Create a post</h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="close-button"
                    >
                        ×
                    </button>
                </div>


                <form onSubmit={handleSubmit}>

                    <textarea
                        placeholder="What's on your mind?"
                        value={content}
                        onChange={(event) =>
                            setContent(event.target.value)
                        }
                        autoFocus
                    />


                    <button
                        type="submit"
                        className="post-button"
                    >
                        Post
                    </button>

                </form>

            </div>

        </div>
    );
}

export default CreatePost;