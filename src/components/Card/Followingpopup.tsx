import { X } from "phosphor-react";
import React, { useState } from "react";
import clsx from "clsx";
import BtnFlow from "@/components/ui/BtnFlow";
import Button from "../ui/Button";
// import Image from "next/image";

interface FollowingPopupProps {
    open: boolean;
    onClose: () => void;
}

interface User {
    name: string;
    email: string;
}

interface Hashtag {
    name: string;
}

interface FollowingPopupProps {
    open: boolean;
    onClose: () => void;
    users: User[];
    hashtags: Hashtag[];
}

const FollowingPopup = ({
    open,
    onClose,
    users,
    hashtags,
}: FollowingPopupProps) => {
    const [tab, setTab] = useState<"user" | "hashtag">("user");
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
            <div className="animate-fadeIn relative w-full max-w-[48rem] rounded-[1.2rem] bg-white p-[1.6rem] shadow-xl">
                <Button
                    className="btn absolute top-[1.4rem] right-[1.6rem] !h-[3.2rem] w-[3.2rem] cursor-pointer text-[#888] hover:text-[#222] focus:outline-none"
                    onClick={onClose}
                    aria-label="Close"
                >
                    <X size={16} weight="light" className="relative" />
                </Button>
                <h5 className="text-h5 mb-[1.2rem] font-medium text-neutral-900">
                    팔로잉
                </h5>
                <div className="relative mb-[.8rem] flex w-full flex-row items-center">
                    <Button
                        className={clsx(
                            "no-before text-primary-400 text-sx-p flex flex-1 cursor-pointer items-center justify-center gap-[.8rem] border-none py-[.8rem] font-semibold transition-colors duration-150",
                            tab === "user" ? "text-[#0A1B3A]" : "text-[#222]",
                        )}
                        onClick={() => setTab("user")}
                    >
                        사용자
                        <p
                            className={clsx(
                                "text-sm-p ml-[.8rem] flex items-center justify-center rounded-[.4rem] bg-neutral-900 px-[.6rem] py-[.4rem] leading-none font-normal text-neutral-50",
                            )}
                        >
                            {users.length}
                        </p>
                    </Button>
                    <Button
                        className={clsx(
                            "no-before text-primary-400 text-sx-p flex flex-1 cursor-pointer items-center justify-center gap-[.8rem] border-none py-[.8rem] font-semibold transition-colors duration-150",
                            tab === "hashtag" ? "text-[#0A1B3A]" : "text-[#222]",
                        )}
                        onClick={() => setTab("hashtag")}
                    >
                        해시태그
                        <p
                            className={clsx(
                                "text-sm-p ml-[.8rem] flex items-center justify-center rounded bg-neutral-900 px-[.8rem] py-[.4rem] leading-none font-normal text-neutral-50",
                            )}
                        >
                            {hashtags.length}
                        </p>
                    </Button>
                    <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#E5E7EB]">
                        <div
                            className="h-full bg-[#0A1B3A] transition-all duration-200"
                            style={{
                                width: "50%",
                                transform:
                                    tab === "user" ? "translateX(0%)" : "translateX(100%)",
                            }}
                        />
                    </div>
                </div>
                {tab === "user" ? (
                    <ul className="flex max-h-[340px] flex-col divide-y divide-[#E5E7EB] overflow-y-auto">
                        {users.map((user, idx) => (
                            <li
                                key={idx}
                                className={clsx(
                                    "flex items-center justify-between px-[1.6rem] py-[1.1rem]",
                                    idx === 0 && "!border-t-0",
                                    idx === users.length - 1 && "border-b border-[#E5E7EB]",
                                )}
                            >
                                <div className="flex items-center gap-[1.2rem]">
                                    {/* <Image
                                        src="/images/img-avatar.svg"
                                        alt="avatar"
                                        className="h-[4rem] w-[4rem] rounded-full object-cover"
                                    /> */}
                                    <div>
                                        <div className="text-med-p font-normal text-neutral-900">
                                            {user.name}
                                        </div>
                                        <div className="text-med-p font-normal text-neutral-900">
                                            {user.email}
                                        </div>
                                    </div>
                                </div>
                                <BtnFlow className="w-[7.3rem] justify-center gap-[.4rem]" />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <ul className="flex max-h-[340px] flex-col divide-y overflow-y-auto border-[#E5E7EB]">
                        {hashtags.map((tag, idx) => (
                            <li
                                key={idx}
                                className={clsx(
                                    "flex items-center justify-between px-[1.6rem] py-[2rem]",
                                    idx === 0 && "!border-t-0",
                                    idx === hashtags.length - 1 && "border-b border-[#E5E7EB]",
                                )}
                            >
                                <span className="text-med-p font-normal text-neutral-900">
                                    {tag.name}
                                </span>
                                <BtnFlow className="w-[7.3rem] justify-center gap-[.4rem]" />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default FollowingPopup;
