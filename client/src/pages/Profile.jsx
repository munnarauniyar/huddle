import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getProfile } from "../services/profileService";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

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


    async function handleAvatarUpload(event) {


        const {
            data: { user: authUser },
            error: authError
        } = await supabase.auth.getUser();

        console.log("AUTH USER:", authUser);
        console.log("AUTH ERROR:", authError);


        const file = event.target.files[0];

        if (!file) {
            return;
        }

        // Basic validation
        if (!file.type.startsWith("image/")) {
            alert("Please select an image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5MB.");
            return;
        }

        if (!currentUser) {
            return;
        }

        const fileExt = file.name.split(".").pop();

        const fileName =
            `${currentUser.id}.${fileExt}`;

        const filePath =
            `${currentUser.id}/${fileName}`;


        // Upload image
        const { error: uploadError } =
            await supabase.storage
                .from("avatars")
                .upload(filePath, file, {
                    upsert: true,
                });


        if (uploadError) {

            console.error(
                "Avatar upload error:",
                uploadError
            );

            alert("Failed to upload avatar.");
            return;
        }


        // Get public URL
        const { data } =
            supabase.storage
                .from("avatars")
                .getPublicUrl(filePath);


        const avatarUrl = data.publicUrl;


        // Save URL in profile
        const { error: updateError } =
            await supabase
                .from("profiles")
                .update({
                    avatar: avatarUrl,
                })
                .eq("id", currentUser.id);


        if (updateError) {

            console.error(
                "Profile update error:",
                updateError
            );

            alert("Avatar uploaded but profile update failed.");
            return;
        }


        // Update local UI
        setProfile({
            ...profile,
            avatar: avatarUrl,
        });

        alert("Profile picture updated!");
    }


    return (
        <div className="profile-page">

            <div className="profile-container">

                {/* PROFILE HEADER */}

                <section className="profile-header">

                    <label className="profile-avatar-upload">

                        <div className="profile-avatar">

                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt={profile.full_name}
                                />
                            ) : (
                                "👤"
                            )}

                        </div>

                        {isOwnProfile && (
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarUpload}
                            />
                        )}

                    </label>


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