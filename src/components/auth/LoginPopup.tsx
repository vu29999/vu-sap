"use client";

import { X } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import { useLoginPopupStore } from "@/store/useLoginPopupStore";
import Image from "next/image";

export default function LoginPopup() {
    // const { open, close } = useLoginPopupStore();
    const { open, mode, close } = useLoginPopupStore();


    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]">
            <div className="bg-white relative w-full h-full flex">

                {/* Close button */}
                <button
                    onClick={close}
                    className="absolute top-[2.4rem] right-[2.4rem] text-neutral-10 cursor-pointer"
                >
                    <X size={32} strokeWidth={1.5} />
                </button>
                <div className="flex-1 bg-neutral-10 content-center justify-items-center">
                    <div className="w-[40rem]">
                        <div className={`${mode === "register" ? "text-left mb-[3.2rem]" : "text-center mb-[4rem]"
                            }`}>
                            <Image
                                src="/images/sapjoy-logo-login.png"
                                alt="logo"
                                width={162}
                                height={56}
                                className="inline-block"
                            />
                            {mode === "login" && (
                                <h2 className="text-sx-p02 mt-[1.6rem] text-neutral-60">
                                    시작하려면 로그인하세요.
                                </h2>
                            )}
                        </div>

                        {mode === "login" && <LoginForm />}
                        {mode === "register" && <RegisterForm />}

                    </div>
                </div>
                <div className="flex-1 bg-primary-main text-neutral-20 content-center justify-items-center">
                    <div className="w-[30rem]">
                        <p className="text-sx-h1 mb-[1.8rem]">
                            SAP, ABAP, ERP 관련 정보를<br />
                            가장 빨리 볼 수 있는 국내 최대<br />
                            <span className="text-error-main font-semibold">SAP 개발자 커뮤니티, 샙조이</span>
                        </p>
                        <p className="text-sx-p mb-[2.4rem]">샙조이는 SAP 지식을 공유하고, 최신 정보를 얻으며, <br />
                            자신의 커리어를 발전시킬 수 있는 공간입니다.</p>
                        <div className="flex items-center gap-[-8px]">
                            {["/images/img-avatar.svg", "/images/img-avatar.svg", "/images/img-avatar.svg", "/images/img-avatar.svg"].map(
                                (src, i) => (
                                    <Image
                                        key={i}
                                        src={src}
                                        alt="User avatar"
                                        width={32}
                                        height={32}
                                        className="rounded-full border-2 border-white -ml-[1rem] first:ml-0"
                                    />
                                )
                            )}
                            <span className="ml-[0.8rem] text-sx-01">Over <strong>10k</strong> happy users</span>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
