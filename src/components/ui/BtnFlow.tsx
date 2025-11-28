
"use client";

import React, { useState } from "react";
import { Check, Plus } from "phosphor-react";
import { clsx } from "clsx";

export type BtnFlowProps = {
    size?: number;
    className?: string;
    activeClassName?: string;   // class khi following = true
    inactiveClassName?: string; // class khi following = false
};

const BtnFlow = ({
    size = 12,
    className = "",
    activeClassName = "bg-[#0A1B3A] text-neutral-10 border border-[#0A1B3A]",
    inactiveClassName = "bg-[#F5F7FA] text-[#0A1B3A] border border-[#F5F7FA]",
}: BtnFlowProps) => {
    const [following, setFollowing] = useState(false);

    return (
        <button
            className={clsx(
                "flex items-center gap-1 px-[.6rem] py-[.4rem] rounded-[.4rem] min-w-[6rem] h-[2.5rem] font-medium text-sx-01 cursor-pointer transition-all duration-200",
                following ? activeClassName : inactiveClassName,
                className
            )}
            onClick={() => setFollowing((f) => !f)}
        >
            {following ? (
                <Check size={size} className="text-neutral-10" />
            ) : (
                <Plus size={size} className="text-primary-400" />
            )}
            {following ? "팔로잉" : "팔로우"}
        </button>
    );
};

export default BtnFlow;




// "use client";

// import React, { useState } from "react";
// import { Check, Plus } from "phosphor-react";
// import { clsx } from "clsx";

// export type BtnFlowProps = {
//     size?: number;
//     className?: string;
// };

// const BtnFlow = ({ size = 12, className = "" }: BtnFlowProps) => {
//     const [following, setFollowing] = useState(false);
//     return (
//         <button
//             className={clsx(
//                 "flex items-center gap-1 px-[.6rem] py-[.4rem] rounded-[.4rem] min-w-[6rem] h-[2.5rem] font-medium text-sx-01 cursor-pointer",
//                 following ? "bg-[#0A1B3A] text-neutral-10" : "bg-[#F5F7FA] text-[#0A1B3A]",
//                 className
//             )}
//             onClick={() => setFollowing(f => !f)}
//         >
//             {following ? (
//                 <Check size={size} className="text-neutral-10" />
//             ) : (
//                 <Plus size={size} className="text-primary-400" />
//             )}
//             {following ? "팔로잉" : "팔로우"}
//         </button>
//     );
// };

// export default BtnFlow;