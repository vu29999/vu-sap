import React from "react";
import clsx from "clsx";
import Image from "next/image";

interface ProfileProps {
    name: string;
    avatar: string;
    className?: string;
}


const Profile = ({ name, avatar, className = "" }: ProfileProps) => (
    <div className={clsx("flex items-center gap-[.6rem]", className)}>
        <div className="flex justify-center items-center bg-neutral-200 rounded-full w-[3.2rem] h-[3.2rem] overflow-hidden">

            <Image src={avatar} alt={name} className="w-full h-full object-cover" width={20} height={20} />

        </div>
        <span className="text-sx-p text-neutral-150">{name}</span>
    </div>
);

export default Profile;
