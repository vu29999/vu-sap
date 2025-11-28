import React from "react";
import Profile from "@/components/ui/Profile";


interface CardRankingProps {
    rankings: { name: string; avatar: string; score: string }[];
}

const CardRanking = ({ rankings }: CardRankingProps) => {
    return (
        <div className="bg-neutral-10 p-[1.6rem] border border-neutral-30 rounded-[1.2rem] w-[22.4rem]">
            <div className="mb-[1.6rem] font-semibold text-neutral-900 text-sx-p">
                <span>Sapjoy</span> 활동 랭킹
            </div>
            <div className="flex flex-col gap-[1.0rem]">
                {rankings.map((user, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                        <Profile name={user.name} avatar={user.avatar} />
                        <span className="bg-primary-surface px-[.75rem] py-[.4rem] rounded-[.4rem] text-primary-main text-sx-01 text-center">{user.score}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardRanking;
