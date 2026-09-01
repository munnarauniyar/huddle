import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/CommunityMembers.css";

function CommunityMembers() {

    const { communityId } = useParams();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const community = {
        name: "Birgunj Public College",
        members: 1240,
    };

    const [members] = useState([
        {
            id: 1,
            name: "Munna Rauniyar",
            username: "munna",
            avatar: "👨",
            role: "Admin",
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
            role: "Member",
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
        {
            id: 6,
            name: "Rahul",
            username: "rahul",
            avatar: "⚽",
            role: "Member",
        },
    ]);

    const filteredMembers = members.filter((member) =>
        `${member.name} ${member.username}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="community-members-page">

            <div className="community-members-container">

                <button
                    className="members-back-button"
                    onClick={() =>
                        navigate(`/communities/${communityId}`)
                    }
                >
                    ← Back to community
                </button>


                <section className="members-header">

                    <h1>
                        {community.name}
                    </h1>

                    <p>
                        {community.members.toLocaleString()} members
                    </p>

                </section>


                <div className="members-search">

                    <span>⌕</span>

                    <input
                        type="text"
                        placeholder="Search members..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />

                </div>


                <section className="members-list">

                    {filteredMembers.map((member) => (

                        <article
                            className="member-card"
                            key={member.id}
                        >

                            <div className="member-avatar">
                                {member.avatar}
                            </div>


                            <div className="member-info">

                                <strong>
                                    {member.name}
                                </strong>

                                <span>
                                    @{member.username}
                                </span>

                            </div>


                            {member.role === "Admin" && (
                                <span className="member-admin">
                                    Admin
                                </span>
                            )}


                            {member.username !== "munna" && (
                                <button
                                    className="member-message-button"
                                    onClick={() =>
                                        navigate(
                                            `/profile/${member.username}`
                                        )
                                    }
                                >
                                    View
                                </button>
                            )}

                        </article>

                    ))}


                    {filteredMembers.length === 0 && (

                        <div className="members-empty">
                            <h3>No members found</h3>

                            <p>
                                Try searching for another name
                                or username.
                            </p>
                        </div>

                    )}

                </section>

            </div>

        </div>
    );
}

export default CommunityMembers;