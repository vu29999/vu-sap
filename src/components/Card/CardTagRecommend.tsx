
import React from "react";
import BtnFlow from "@/components/ui/BtnFlow";
import Tag from "@/components/ui/Tag";
import CardTitle from "@/components/ui/CardTitle";

interface CardTagRecommendProps {
    tags: string[];
}


const CardTagRecommend = ({ tags }: CardTagRecommendProps) => {
    return (
        <div className="bg-neutral-50 p-[1.6rem] border border-neutral-200 rounded-[1.2rem] w-[22.4rem]">
            <CardTitle>추천 태그</CardTitle>
            <div className="flex flex-col gap-[1rem]">
                {tags.map((tag, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                        <Tag text={tag} />
                        <BtnFlow />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardTagRecommend;
