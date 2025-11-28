import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useUIStore } from "@/store/useUIStore";
// import { CaretDoubleRight } from "phosphor-react";

// const isLogin = false;

interface NavbarProfileProps {
    collapsed?: boolean;
}
const NavbarProfile = ({ collapsed }: NavbarProfileProps) => {
    const { status, setStatus } = useUIStore();
    const isLogin = status === "Login";

    return (
        <div
            className="border-b border-neutral-30 pb-[1.6rem]"
        >
            <div
                className={clsx(
                    " rounded-[1.2rem]",
                    collapsed ? "border-0 p-0" : "border border-[#EDEDED] mb-[.8rem] p-[1.6rem]",
                )}
            >
                <div
                    className={clsx(
                        "gap-[1.2rem]",
                        collapsed ? "flex justify-center" : "flex justify-baseline mb-[1.4rem]",
                    )}
                >
                    <Image
                        src={isLogin ? "/images/img-avatar.svg" : "/images/img-user.svg"}
                        alt="avatar"
                        className="!h-[4rem] object-contain"
                        width={collapsed ? 32 : 40}
                        height={collapsed ? 32 : 40}
                    />
                    <div className={clsx("w-[14rem]", collapsed ? "hidden" : "block")}>
                        <p className="text-sx-p color-01 font-semibold">
                            {isLogin ? "닉네임" : "로그인이 필요합니다."}
                        </p>
                        <p className="text-sx-02 color-04 text-neutral-500">
                            {isLogin
                                ? "1년차 • PP 전문가"
                                : "SAP 개발자들과 인사이트를 나누세요."}
                        </p>
                    </div>
                </div>
                <div className={clsx(collapsed ? "hidden" : "block")}>
                    {isLogin ? (


                        <div
                            className={clsx(
                                "px-[1.2rem] py-[0.7rem] bg-primary-50 flex bg-[linear-gradient(0deg,#001C54,#001C54),linear-gradient(165.96deg,rgba(0,0,0,0.1)_43.87%,rgba(0,0,0,0.4)_92.5%)] shadow-[6px_6px_32px_0px_#0000000F] rounded-xl",
                                collapsed ? "hidden" : "flex",
                            )}
                        >
                            <div className="border-solid border-r-[1px] border-[#4f5b90] pr-[1.35rem]">
                                <p className="text-[#878787] text-sx-01 font-medium mb-[0.2rem]">등급</p>
                                <div className="flex items-center gap-[.2rem]">
                                    <Image
                                        src="/images/ico-rank.svg"
                                        width={20}
                                        height={20}
                                        alt="rank logo"
                                    />
                                    <span className="text-sx-p inline-block font-medium text-[#fff] ">
                                        플래티넘
                                    </span>
                                </div>
                            </div>
                            <div className="pl-[1.35rem]">
                                <p className="text-[#878787] text-sx-01 font-medium mb-[0.2rem]">포인트</p>
                                <div className="flex items-center gap-[.2rem]">
                                    <span className="text-sx-p inline-block font-medium text-[#fff]">
                                        100,000
                                    </span>
                                    <span className="text-sx-p inline-block font-bold text-[#fff]">
                                        P
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (


                        <button
                            onClick={() => setStatus("Login")}
                            className="btn text-white bg-[#001C54] 
            [background-image:linear-gradient(0deg,#001C54,#001C54),linear-gradient(165.96deg,rgba(0,0,0,0.1)_43.87%,rgba(0,0,0,0.4)_92.5%)] 
            shadow-[6px_6px_32px_0px_#0000000F] p-[0.8rem] inline-block rounded-[10px] text-center relative w-full text-sx-02"
                        >
                            <span className="color-02">지금 둘러보기</span>
                        </button>
                    )}
                </div>

            </div>

            <div>

                <div
                    className={clsx(
                        " rounded-[1.2rem] border border-[#EDEDED] px-[1.6rem] py-[1.3rem]",
                        collapsed ? "hidden" : "block",
                    )}
                >
                    <Link href="#" className="flex items-center gap-[1.6rem] justify-between" title="">

                        <Image
                            src="/images/ico-agree.svg"
                            width={32}
                            height={32}
                            alt="icon"
                        />
                        <span className="text-sx-02 font-medium inline-block">
                            프로젝트 매칭 동의하고 커리어 시작하기
                        </span>
                        <Image
                            src="/images/ico-agree-right.svg"
                            width={16}
                            height={16}
                            alt="icon right"
                        />
                    </Link>
                </div>
            </div>


        </div>
    );
};

export default NavbarProfile;


// <div className="btn btn-primary">
//     <div className="!flex items-center justify-center">
//         <p className="text-sm-p border-r border-[#505C91] pr-[1.45rem] text-left font-medium text-neutral-500">
//             등급{" "}
//             <span className="flex items-center text-white">
//                 <Image
//                     src="/images/ico-badge.svg"
//                     width={20}
//                     height={20}
//                     alt="ico-badge"
//                 />{" "}
//                 플래티넘
//             </span>
//         </p>
//         <p className="text-sm-p pl-[1.45rem] text-left font-medium text-neutral-500">
//             포인트 <span className="block text-white">100,000 P</span>
//         </p>
//     </div>
// </div>

{/* {isLogin ? (
                <div
                    className={clsx(
                        "rounded-[1.2rem] border border-neutral-200 p-[1.6rem]",
                        collapsed ? "hidden" : "block",
                    )}
                >
                    <a
                        href="#"
                        aria-label=""
                        title="프로젝트 매칭 동의하고 커리어 시작하기"
                        className="wrap flex items-center justify-between gap-[1.6rem]"
                    >
                        <Image
                            src="/images/ico-cta.svg"
                            alt="icon"
                            width={32}
                            height={32}
                        />
                        <p className="text-sm-p flex-1 font-medium text-neutral-900">
                            프로젝트 매칭 동의하고 커리어 시작하기
                        </p>
                        <CaretDoubleRight size={16} className="text-neutral-500" />
                    </a>
                </div>
            ) : ( */}

{/* {isLogin && (
                <div
                    className={clsx(
                        "bg-primary-50 mt-[1.6rem] rounded-[1.2rem] border border-neutral-200 p-[1.6rem]",
                        collapsed ? "hidden" : "block",
                    )}
                >
                    <a href="#" className="flex flex-wrap items-center gap-[.8rem]">
                        <Image
                            src="/images/kakao-logo.svg"
                            width={26}
                            height={28}
                            alt="kakao logo"
                        />
                        <Image
                            src="/images/sapjoy-logo.svg"
                            width={54}
                            height={19}
                            alt="logo"
                        />
                        <span className="text-med-p inline-block font-semibold">
                            카카오 오픈 채팅
                        </span>
                    </a>
                </div>
            )} */}