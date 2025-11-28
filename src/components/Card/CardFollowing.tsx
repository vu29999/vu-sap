import React, { useState } from "react";
import Profile from "@/components/ui/Profile";
import FollowingPopup from "./Followingpopup";

interface User {
    name: string;
    email: string;
}

interface Hashtag {
    name: string;
}

interface CardFollowingProps {
    profiles: { name: string; avatar: string }[];
    users: User[];
    hashtags: Hashtag[];
}

const CardFollowing = ({ profiles, users, hashtags }: CardFollowingProps) => {
    const [showPopup, setShowPopup] = useState(false);

    return (
        <>
            <div className="w-[22.4rem] rounded-[1.2rem] border border-neutral-200 bg-neutral-50 p-[1.6rem]">
                <div className="mb-[1.6rem] flex items-center justify-between">
                    <span className="text-sx-p font-semibold text-neutral-900">
                        팔로잉
                    </span>
                    <button
                        className="text-med-p cursor-pointer font-semibold text-[#0A1B3A]"
                        onClick={() => setShowPopup(true)}
                    >
                        더보기
                    </button>
                </div>
                <div className="flex flex-col gap-[1.2rem]">
                    {profiles.map((profile, idx) => (
                        <Profile key={idx} name={profile.name} avatar={profile.avatar} />
                    ))}
                </div>
            </div>
            {showPopup && (
                <FollowingPopup
                    open={showPopup}
                    onClose={() => setShowPopup(false)}
                    users={users}
                    hashtags={hashtags}
                />
            )}
        </>
    );
};

export default CardFollowing;
