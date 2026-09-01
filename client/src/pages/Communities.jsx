import { useState } from "react";
import "../styles/Communities.css";

import { useNavigate } from "react-router-dom";

function Communities() {

    const [communities, setCommunities] = useState([
        {
            id: 1,
            name: "Birgunj Public College",
            username: "bpc",
            description:
                "Official community for students, teachers and members of Birgunj Public College.",
            members: 1240,
            category: "Education",
            avatar: "🏫",
            joined: true,
        },

        {
            id: 2,
            name: "Birgunj Developers",
            username: "birgunjdev",
            description:
                "A community for developers, programmers and tech enthusiasts in Birgunj.",
            members: 328,
            category: "Technology",
            avatar: "💻",
            joined: false,
        },

        {
            id: 3,
            name: "Social Workers Nepal",
            username: "socialworkers",
            description:
                "Connect with people working towards positive social change.",
            members: 856,
            category: "Social",
            avatar: "🤝",
            joined: false,
        },

        {
            id: 4,
            name: "BIM Students",
            username: "bimstudents",
            description:
                "A place for BIM students to discuss studies, projects, exams and opportunities.",
            members: 642,
            category: "Education",
            avatar: "🎓",
            joined: false,
        },

        {
            id: 5,
            name: "Hackathon Nepal",
            username: "hackathon",
            description:
                "Find teammates, share ideas and discover upcoming hackathons.",
            members: 519,
            category: "Technology",
            avatar: "🚀",
            joined: false,
        },
    ]);

    const [search, setSearch] = useState("");

    function toggleJoin(id) {

        setCommunities((currentCommunities) =>
            currentCommunities.map((community) => {

                if (community.id !== id) {
                    return community;
                }

                return {
                    ...community,
                    joined: !community.joined,
                    members: community.joined
                        ? community.members - 1
                        : community.members + 1,
                };
            })
        );
    }

    const filteredCommunities = communities.filter((community) =>
        community.name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="communities-page">

            <div className="communities-container">

                {/* HEADER */}

                <section className="communities-header">

                    <div>
                        <h1>Communities</h1>

                        <p>
                            Find people who share your interests.
                        </p>
                    </div>

                </section>


                {/* SEARCH */}

                <div className="community-search">

                    <span>⌕</span>

                    <input
                        type="text"
                        placeholder="Search communities..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                    />

                </div>


                {/* JOINED */}

                <section className="community-section">

                    <div className="section-heading">

                        <h2>
                            Your communities
                        </h2>

                    </div>


                    <div className="community-grid">

                        {communities
                            .filter((community) => community.joined)
                            .map((community) => (

                                <CommunityCard
                                    key={community.id}
                                    community={community}
                                    onToggleJoin={toggleJoin}
                                />

                            ))}

                    </div>

                </section>


                {/* DISCOVER */}

                <section className="community-section">

                    <div className="section-heading">

                        <h2>
                            Discover communities
                        </h2>

                    </div>


                    <div className="community-grid">

                        {filteredCommunities.map((community) => (

                            <CommunityCard
                                key={community.id}
                                community={community}
                                onToggleJoin={toggleJoin}
                            />

                        ))}

                    </div>

                </section>

            </div>

        </div>
    );
}


function CommunityCard({ community, onToggleJoin }) {

    const navigate = useNavigate();

    return (
        <article
            className="community-card"
            onClick={() => navigate(`/communities/${community.id}`)
            }
        >

            <div className="community-card-top">

                <div className="community-avatar">
                    {community.avatar}
                </div>

                <span className="community-category">
                    {community.category}
                </span>

            </div>


            <h3>
                {community.name}
            </h3>


            <p className="community-username">
                @{community.username}
            </p>


            <p className="community-description">
                {community.description}
            </p>


            <div className="community-card-bottom">

                <span className="community-members">
                    {community.members.toLocaleString()} members
                </span>


                <button
                    className={
                        community.joined
                            ? "joined-button"
                            : "join-button"
                    }
                    onClick={(event) => {
                        event.stopPropagation();

                        onToggleJoin(community.id);
                    }}
                >
                    {community.joined
                        ? "Joined"
                        : "Join"}
                </button>

            </div>

        </article>
    );
}


export default Communities;