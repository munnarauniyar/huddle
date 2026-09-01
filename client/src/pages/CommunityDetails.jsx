import { useParams } from "react-router-dom";
import { useState } from "react";

import { Link } from "react-router-dom";
import "../styles/CommunityDetails.css";

function CommunityDetails() {

    const { communityId } = useParams();

    const [joined, setJoined] = useState(true);

    const [posts, setPosts] = useState([
        {
            id: 1,
            author: "Sujal",
            username: "sujal",
            time: "2h",
            content:
                "Anyone attending the tech meetup this Saturday?",
            replies: 12,
            likes: 8,
        },
        {
            id: 2,
            author: "Aayush",
            username: "aayush",
            time: "4h",
            content:
                "Looking for two people interested in joining our hackathon team.",
            replies: 7,
            likes: 14,
        },
    ]);

    const members = [
        {
            id: 1,
            name: "Munna Rauniyar",
            username: "munna",
            avatar: "👨",
            role: "Member",
        },
        {
            id: 2,
            name: "Sujal",
            username: "sujal",
            avatar: "🎮",
            role: "Member",
        },
        {
            id: 3,
            name: "Riya",
            username: "riya",
            avatar: "👩",
            role: "Admin",
        },
        {
            id: 4,
            name: "Aayush",
            username: "aayush",
            avatar: "🚀",
            role: "Member",
        },
        {
            id: 5,
            name: "Suman",
            username: "suman",
            avatar: "🎨",
            role: "Member",
        },
    ];

    const community = {
        name: "Birgunj Public College",
        username: "bpc",
        description:
            "Official community for students, teachers and members of Birgunj Public College.",
        members: 1240,
        category: "Education",
        avatar: "🏫",
    };

    return (
        <div className="community-details-page">

            <div className="community-details-container">

                {/* HEADER */}

                <section className="community-details-header">

                    <div className="community-large-avatar">
                        {community.avatar}
                    </div>

                    <div className="community-details-info">

                        <span className="community-category">
                            {community.category}
                        </span>

                        <h1>
                            {community.name}
                        </h1>

                        <p className="community-details-username">
                            @{community.username}
                        </p>

                        <p className="community-details-description">
                            {community.description}
                        </p>

                        <span className="community-details-members">
                            {community.members.toLocaleString()} members
                        </span>

                    </div>

                    <button
                        className={
                            joined
                                ? "community-leave-button"
                                : "community-join-button"
                        }
                        onClick={() => setJoined(!joined)}
                    >
                        {joined ? "Joined" : "Join"}
                    </button>

                </section>


                {/* COMMUNITY NAVIGATION */}

                <div className="community-tabs">

                    <button className="active">
                        Posts
                    </button>

                    <button
                        onClick={() =>
                            window.location.href =
                            `/communities/${communityId}/members`
                        }
                    >
                        Members
                    </button>

                    <button>
                        About
                    </button>

                </div>


                {/* CREATE POST */}

                {joined && (
                    <button className="community-create-post">
                        + Start a conversation
                    </button>
                )}


                {/* POSTS */}

                <section className="community-posts">

                    {posts.map((post) => (

                        <article
                            className="community-post-card"
                            key={post.id}
                        >

                            <div className="community-post-header">

                                <div className="community-post-avatar">
                                    {post.author.charAt(0)}
                                </div>

                                <div>
                                    <strong>
                                        {post.author}
                                    </strong>

                                    <span>
                                        @{post.username} · {post.time}
                                    </span>
                                </div>

                            </div>


                            <p className="community-post-content">
                                {post.content}
                            </p>


                            <div className="community-post-actions">

                                <button>
                                    ♡ {post.likes}
                                </button>

                                <button>
                                    💬 {post.replies}
                                </button>

                            </div>

                        </article>

                    ))}

                </section>

            </div>

        </div>
    );
}

export default CommunityDetails;