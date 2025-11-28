"use client";
import Image from "next/image";
import PopupContainer from "@/components/popup/PopupContentHeader";
import { User, Clock, Gear, SignOut } from "@phosphor-icons/react";
import { useUIStore } from "@/store/useUIStore";
import Link from "next/link";

interface PopupUserMenuProps {
    isOpen: boolean;
    onClose: () => void;
    triggerRef?: React.RefObject<HTMLElement | null>;
}

const PopupUserMenu = ({ isOpen, onClose, triggerRef }: PopupUserMenuProps) => {
    const { setStatus } = useUIStore();

    return (
        <PopupContainer isOpen={isOpen} onClose={onClose} triggerRef={triggerRef} align="right">
            <div
                className="w-[30rem] bg-white rounded-2xl shadow-lg border p-[1.2rem] z-50"
            >
                <div className="">
                    {/* User Info */}
                    <div className="flex items-center gap-3 border-b border-neutral-30 pb-[1.2rem] mb-[1.2rem]">
                        <Image
                            src="/images/img-avatar.svg"
                            alt="avatar"
                            width={40}
                            height={40}
                            className="rounded-full"
                        />
                        <div>
                            <p className="text-sx-p font-semibold text-neutral-100">닉네임</p>
                            <p className="text-sx-02 text-neutral-60">sapjoy@gmail.com</p>
                        </div>
                    </div>

                    {/* Menu List */}
                    <ul className="flex flex-col">

                        <li>
                            <Link href="/my-info/profile" title="내 정보"
                                className="flex items-center gap-[0.8rem] px-[0.8rem] py-[0.8rem] rounded-[0.4rem] hover:bg-primary-surface cursor-pointer text-sx-p text-neutral-100"
                            >
                                <User size={20} />
                                <span className="text-sx-p">내 정보</span>
                            </Link>

                        </li>
                        <li>
                            <Link href="#" title="내 활동"
                                className="flex items-center gap-[0.8rem] px-[0.8rem] py-[0.8rem] rounded-[0.4rem] hover:bg-primary-surface cursor-pointer text-sx-p text-neutral-100"
                            >
                                <Clock size={20} />
                                <span className="text-sx-p">내 활동</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="#" title="설정"
                                className="flex items-center gap-[0.8rem] px-[0.8rem] py-[0.8rem] rounded-[0.4rem] hover:bg-primary-surface cursor-pointer text-sx-p text-neutral-100"
                            >
                                <Gear size={20} />
                                <span className="text-sx-p">설정</span>
                            </Link>
                        </li>

                    </ul>

                    {/* Logout */}
                    <div className="border-t border-neutral-30 pt-[1.2rem] mt-[1.2rem]">
                        <button className="flex items-center gap-[0.8rem] w-full px-[0.8rem] py-[0.8rem] rounded-[0.4rem] hover:bg-primary-surface cursor-pointer text-sx-p text-neutral-100"
                            onClick={() => {
                                setStatus("NoLogin"); // ⭐ chuyển sang trạng thái chưa login
                                onClose();            // đóng popup
                            }}
                        >
                            <SignOut size={20} />
                            <span className="text-sx-p">로그아웃</span>
                        </button>
                    </div>
                </div>
            </div>
        </PopupContainer>
    );
};

export default PopupUserMenu;

