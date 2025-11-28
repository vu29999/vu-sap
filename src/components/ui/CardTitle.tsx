import React from "react";
import clsx from "clsx";

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
}


const CardTitle = ({ children, className = "" }: CardTitleProps) => (
    <div className={clsx("mb-[1.6rem] font-semibold text-neutral-900 text-sx-p", className)}>
        {children}
    </div>
);


export default CardTitle;
