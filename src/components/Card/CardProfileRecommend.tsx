
import React from "react";
import BtnFlow from "@/components/ui/BtnFlow";
import CardTitle from "@/components/ui/CardTitle";
import Profile from "@/components/ui/Profile";


interface CardProfileRecommendProps {
    profiles: { name: string; avatar: string }[];
}

const CardProfileRecommend = ({ profiles }: CardProfileRecommendProps) => {
    return (
        <div className=" p-[1.6rem] border border-neutral-30 rounded-[1.2rem] w-[22.4rem]">
            <CardTitle>추천 프로필 </CardTitle>
            <div className="flex flex-col gap-[1rem]">
                {profiles.map((profile, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                        <Profile name={profile.name} avatar={profile.avatar} />
                        <BtnFlow />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardProfileRecommend;
