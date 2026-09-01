import { useState } from "react";
import avatars from "../data/avatars";
import "../styles/Profile.css";

function Profile() {

    const [selectedAvatar, setSelectedAvatar] = useState("boy");

    const user = {
        name: "Munna Rauniyar",
        username: "munna",
        location: "Birgunj, Nepal",
        bio: "Building things, learning things and meeting interesting people.",
        posts: 8,
        communities: 12,
        replies: 24,
    };

    return (
        <div className="profile-page">

            <div className="profile-container">

                {/* PROFILE HEADER */}

                <section className="profile-header">

                    <div className="profile-avatar">
                        {
                            avatars.find(
                                (avatar) =>
                                    avatar.id === selectedAvatar
                            )?.emoji
                        }
                    </div>


                    <div className="profile-info">

                        <h1>{user.name}</h1>

                        <p className="profile-username">
                            @{user.username}
                        </p>

                        <p className="profile-location">
                            📍 {user.location}
                        </p>

                        <p className="profile-bio">
                            {user.bio}
                        </p>

                    </div>


                    <button className="edit-profile-button">
                        Edit profile
                    </button>

                </section>


                {/* STATS */}

                <section className="profile-stats">

                    <div>
                        <strong>{user.posts}</strong>
                        <span>Posts</span>
                    </div>

                    <div>
                        <strong>{user.replies}</strong>
                        <span>Replies</span>
                    </div>

                    <div>
                        <strong>{user.communities}</strong>
                        <span>Communities</span>
                    </div>

                </section>


                {/* AVATAR SELECTOR */}

                <section className="avatar-section">

                    <h2>Choose your avatar</h2>

                    <div className="avatar-list">

                        {avatars.map((avatar) => (

                            <button
                                key={avatar.id}
                                className={`avatar-option ${selectedAvatar === avatar.id
                                        ? "selected"
                                        : ""
                                    }`}
                                onClick={() =>
                                    setSelectedAvatar(avatar.id)
                                }
                            >

                                <span>
                                    {avatar.emoji}
                                </span>

                                <small>
                                    {avatar.name}
                                </small>

                            </button>

                        ))}

                    </div>

                </section>


                {/* PROFILE CONTENT */}

                <section className="profile-content">

                    <div className="profile-tabs">

                        <button className="active">
                            Posts
                        </button>

                        <button>
                            Replies
                        </button>

                        <button>
                            Communities
                        </button>

                    </div>


                    <div className="profile-empty">

                        <h3>Your posts will appear here</h3>

                        <p>
                            Start a conversation and it will
                            show up on your profile.
                        </p>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Profile;