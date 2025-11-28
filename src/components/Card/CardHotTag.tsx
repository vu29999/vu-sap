import React from "react";
import HotTag from "../ui/HotTag";


interface CardHotTagProps {
    tagRows: string[][];
}

const CardHotTag = ({ tagRows }: CardHotTagProps) => {
    return (
        <div className="bg-neutral-10 p-[1.6rem] border border-neutral-30 rounded-[1.2rem] w-[22.4rem]">
            <div className="mb-[1.6rem] font-semibold text-neutral-900 text-sx-p">지금 뜨는 태그</div>
            <div className="flex flex-col gap-[.8rem]">
                {tagRows.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex flex-wrap gap-[0.8rem]">
                        {row.map((tag, tagIdx) => (
                            <HotTag key={tagIdx} text={tag} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardHotTag;

