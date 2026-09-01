import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import avatars from "../data/avatars";
import users from "../data/users";

import "../styles/Profile.css";

function Profile() {

    const { username } = useParams();

    const navigate = useNavigate();

    const [selectedAvatar, setSelectedAvatar] = useState(null);

    const user = users.find(
        (item) => item.username === username
    );

    if (!user) {
        return (
            <div className="profile-page">

                <div className="profile-container">

                    <h2>
                        User not found
                    </h2>

                    <button
                        onClick={() => navigate("/")}
                    >
                        Go home
                    </button>

                </div>

            </div>
        );
    }

    const currentAvatar =
        selectedAvatar || user.avatar;

    return (
        <div className="profile-page">

            <div className="profile-container">

                <section className="profile-header">

                    <div className="profile-avatar">
                        {currentAvatar}
                    </div>


                    <div className="profile-info">

                        <h1>
                            {user.name}
                        </h1>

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


                    {user.username === "munna" ? (

                        <button className="edit-profile-button">
                            Edit profile
                        </button>

                    ) : (

                        <button
                            className="edit-profile-button"
                            onClick={() =>
                                    navigate(
                                        `/chat/${user.username}`
                                    )
                                
                            }
                        >
                            Message
                        </button>

                    )}

                </section>


                <section className="profile-stats">

                    <div>
                        <strong>
                            {user.posts}
                        </strong>

                        <span>
                            Posts
                        </span>
                    </div>


                    <div>
                        <strong>
                            {user.replies}
                        </strong>

                        <span>
                            Replies
                        </span>
                    </div>


                    <div>
                        <strong>
                            {user.communities}
                        </strong>

                        <span>
                            Communities
                        </span>
                    </div>

                </section>


                {user.username === "munna" && (

                    <section className="avatar-section">

                        <h2>
                            Choose your avatar
                        </h2>

                        <div className="avatar-list">

                            {avatars.map((avatar) => (

                                <button
                                    key={avatar.id}
                                    className={`avatar-option ${currentAvatar === avatar.emoji
                                            ? "selected"
                                            : ""
                                        }`}
                                    onClick={() =>
                                        setSelectedAvatar(
                                            avatar.emoji
                                        )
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

                )}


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

                        <h3>
                            {user.name}'s posts
                        </h3>

                        <p>
                            Posts and conversations will
                            appear here.
                        </p>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Profile;