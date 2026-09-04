import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getProfile } from "../services/profileService";
import { useAuth } from "../context/AuthContext";

import "../styles/Profile.css";

function Profile() {

    const { username } = useParams();
    const navigate = useNavigate();

    const { profile: currentUser } = useAuth();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function loadProfile() {

            setLoading(true);

            const data = await getProfile(username);

            setProfile(data);

            setLoading(false);
        }

        loadProfile();

    }, [username]);


    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-container">
                    <p>Loading profile...</p>
                </div>
            </div>
        );
    }


    if (!profile) {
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


    const isOwnProfile =
        currentUser?.username === profile.username;


    return (
        <div className="profile-page">

            <div className="profile-container">

                {/* PROFILE HEADER */}

                <section className="profile-header">

                    <div className="profile-avatar">
                        {profile.avatar || "👤"}
                    </div>


                    <div className="profile-info">

                        <h1>
                            {profile.full_name}
                        </h1>

                        <p className="profile-username">
                            @{profile.username}
                        </p>

                        <p className="profile-bio">
                            {profile.bio || "No bio yet."}
                        </p>

                    </div>


                    {isOwnProfile ? (

                        <button
                            className="edit-profile-button"
                        >
                            Edit profile
                        </button>

                    ) : (

                        <button
                            className="edit-profile-button"
                            onClick={() =>
                                navigate(
                                    `/chat/${profile.username}`
                                )
                            }
                        >
                            Message
                        </button>

                    )}

                </section>


                {/* PROFILE STATS */}

                <section className="profile-stats">

                    <div>
                        <strong>0</strong>
                        <span>Posts</span>
                    </div>

                    <div>
                        <strong>0</strong>
                        <span>Replies</span>
                    </div>

                    <div>
                        <strong>0</strong>
                        <span>Communities</span>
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

                        <h3>
                            {profile.full_name}'s posts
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