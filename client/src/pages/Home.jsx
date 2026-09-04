import { useState } from "react";

import PostCard from "../components/Feed/PostCard";
import CreatePost from "../components/Feed/CreatePost";
import { useAuth } from "../context/AuthContext";

import "../components/Feed/Feed.css";



function Home() {

    const [showComposer, setShowComposer] = useState(false);

    const { user, profile, loading } = useAuth();

    console.log("AUTH USER:", user);
    console.log("PROFILE:", profile);

    const [posts, setPosts] = useState([
        {
            id: 1,
            author: "Munna Rauniyar",
            username: "munna",
            time: "1h",
            content:
                "Does anyone know a good place to learn React in Birgunj?",
            replies: 12,
            likes: 8,
        },

        {
            id: 2,
            author: "Sujal",
            username: "sujal",
            time: "2h",
            community: "Birgunj Public College",
            content:
                "Anyone attending the tech meetup this Saturday?",
            replies: 12,
            likes: 8,
        },

        {
            id: 3,
            author: "Aayush",
            username: "aayush",
            time: "4h",
            content:
                "Looking for two people interested in joining our hackathon team.",
            replies: 7,
            likes: 14,
        },

        {
            id: 4,
            author: "Riya",
            username: "riya",
            time: "6h",
            community: "Birgunj Social Workers",
            content:
                "We are planning a community cleanup this weekend.",
            replies: 18,
            likes: 26,
        },
    ]);

    function handleCreatePost(newPost) {
        setPosts([newPost, ...posts]);
    }

    return (
        <div className="home-page">

            <div className="home-container">

                <section className="home-header">
                    <h1>Good morning 👋</h1>

                    <p>
                        See what's happening in your communities.
                    </p>
                </section>


                <button
                    className="create-post"
                    onClick={() => setShowComposer(true)}
                >
                    + Start a conversation
                </button>


                <section className="communities-preview">

                    <div className="section-heading">
                        <h2>Your communities</h2>
                    </div>

                    <div className="community-list">

                        <div className="community-chip">
                            BPC
                        </div>

                        <div className="community-chip">
                            Tech
                        </div>

                        <div className="community-chip">
                            Social Workers
                        </div>

                    </div>

                </section>



                    <div className="feed">

                        <div className="section-heading">
                            <h2>Recent posts</h2>
                        </div>

                        {posts.map((post) => (
                            <PostCard
                                key={post.id}
                                {...post}
                            />
                        ))}

                    </div>

            </div>

            {showComposer && (
                <CreatePost
                    onCreatePost={handleCreatePost}
                    onClose={() => setShowComposer(false)}
                />
            )}

        </div>
    );
}

export default Home;