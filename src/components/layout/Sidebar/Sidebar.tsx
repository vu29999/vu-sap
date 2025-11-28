// import { useEffect } from "react";
// import { usePathname } from "next/navigation";

import CardProfileRecommend from "@/components/Card/CardProfileRecommend";
import CardHotTag from "@/components/Card/CardHotTag";
import CardRanking from "@/components/Card/CardRanking";
import { useUIStore } from "@/store/useUIStore";
import Image from "next/image";
import { profiles, tagRows, rankings } from "@/mocks/sidebar.mock";


const Sidebar = () => {
    const { status } = useUIStore();
    // const pathname = usePathname(); , setStatus

    // useEffect(() => {
    //     if (pathname.startsWith("/board")) {
    //         setStatus("Board");
    //     } else if (pathname.startsWith("/community/")) {
    //         setStatus("Post_Detail");
    //     } else if (pathname.startsWith("/my-info")) {
    //         setStatus("NoLogin");
    //     } else {
    //         setStatus("NoLogin"); // default
    //     }
    // }, [pathname, setStatus]);

    return (
        <div className="sticky top-[7.6rem] h-[calc(100vh-8.2rem)] box-border w-full shrink-0 overflow-hidden border-l border-neutral-30 lg:w-[248px]">
            <div className="flex flex-col h-full px-[12px] py-[16px] overflow-y-auto overflow-x-hidden">

                {(status === "Login" || status === "NoLogin") && (
                    <CardProfileRecommend profiles={profiles} />
                )}

                {(status === "Board" || status === "Post_Detail") && (
                    <>
                        <CardHotTag tagRows={tagRows} />
                        <div className="my-[1.6rem]">
                            <CardRanking rankings={rankings} />
                        </div>

                        <div>
                            <Image
                                src="/images/sidebar-banners.png"
                                width={224}
                                height={360}
                                alt="ABAP 3.0 출간"
                                className="w-full"
                            />
                        </div>
                    </>
                )}

                <div
                    className={`bg-neutral-30 px-[16px] py-[4.8px] justify-items-center rounded-[6px]
                        ${status === "Login"
                            ? "fixed bottom-4 w-[22.4rem]"
                            : status === "NoLogin"
                                ? "mt-[2.4rem]"
                                : status === "Board" || status === "Post_Detail"
                                    ? "mt-[1.2rem]"
                                    : ""
                        }`}
                >
                    <Image
                        src="/images/logo-sidebar.png"
                        width={89}
                        height={29}
                        alt="image gentalk"
                    />

                </div>

            </div>
        </div>
    );
};

export default Sidebar;

