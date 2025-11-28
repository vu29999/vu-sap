import React from "react";
import clsx from "clsx";

interface HotTagProps {
    text: string;
    className?: string;
}


const HotTag = ({ text, className = "" }: HotTagProps) => (
    <span
        className={clsx(
            "inline-block bg-primary-surface px-[0.8rem] py-[.4rem] rounded-[0.4rem] text-sx-p text-primary-main bg-primary-50",
            className
        )}
    >
        {text}
    </span>
);

export default HotTag;
