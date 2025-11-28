

"use client";

import NavbarProfile from "@/components/layout/NavbarProfile/NavbarProfile";
import Logo from "@/components/ui/logo";
import clsx from "clsx";
import { cn } from "@/lib/utils"

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import { CaretDoubleLeft, CaretDoubleRight } from "phosphor-react";
import NavbarItem from "@/components/layout/NavbarItem/NavbarItem";
import NavbarMyPage from "@/components/layout/NavbarItem/NavbarMyPage";
import { navbarItems, myPageItems } from "@/mocks/navbarItem.mock";

interface NavbarProps {
    isOpen: boolean;
    collapsed: boolean;
    setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar = ({ isOpen, collapsed, setCollapsed }: NavbarProps) => {
    const [showMyPage, setShowMyPage] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setShowMyPage(pathname.startsWith("/my-info"));
    }, [pathname]);


    return (
        <>
            <div
                className={cn(
                    "z-[100] text-[20px] text-med-p fixed top-0 left-0 box-border h-screen shrink-0 overflow-y-auto border-r border-neutral-200 bg-white p-[12px] lg:sticky lg:translate-x-0 transition-transform duration-300 ",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    collapsed ? "w-[80px]" : "w-[248px]",
                )}
            >
                <Logo collapsed={collapsed} />
                <NavbarProfile collapsed={collapsed} />

                <div className="max-h-[55rem] overflow-y-auto py-[2rem]">
                    {showMyPage ? (
                        <NavbarMyPage
                            collapsed={collapsed}
                            onBack={() => setShowMyPage(false)}
                            myPageItems={myPageItems} // ✅ Truyền vào đây
                        />
                    ) : (
                        navbarItems.map((item, index) => (
                            <NavbarItem
                                key={index}
                                icon={item.icon}
                                iconHover={item.iconHover}
                                label={item.label}
                                collapsed={collapsed}
                                submenu={item.submenu}
                            />
                        ))
                    )}

                </div>


                <div className="fixed bottom-[1.6rem] left-1/2 box-border w-[calc(100%-3.2rem)] -translate-x-1/2 transform rounded-[1rem] border border-neutral-200 p-[.2rem]">
                    <button
                        onClick={() => setCollapsed((prev) => !prev)}
                        className={clsx(
                            "flex w-full cursor-pointer items-center justify-center gap-[.8rem] rounded-[.8rem] border-[0.5px] border-b-0 border-neutral-200 py-[.8rem] text-center",
                            collapsed ? "min-w-[4rem]" : "",
                        )}
                    >
                        {/* Icon + Text */}
                        {collapsed ? (
                            <CaretDoubleRight size={20} />
                        ) : (
                            <CaretDoubleLeft size={20} />
                        )}
                        <span
                            className={clsx(
                                "text-sx-p02 font-semibold text-neutral-100 transition-opacity duration-300",
                                collapsed ? "hidden" : "inline-block",
                            )}
                        >
                            메뉴 접기
                        </span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navbar;



// "use client";

// import NavbarProfile from "@/components/layout/NavbarProfile/NavbarProfile";
// import Logo from "@/components/ui/logo";
// import clsx from "clsx";
// import { cn } from "@/lib/utils";
// import { CaretDoubleLeft, CaretDoubleRight } from "phosphor-react";

// import NavbarItem from "@/components/layout/NavbarItem/NavbarItem";
// import NavbarMyPage from "@/components/layout/NavbarItem/NavbarMyPage";
// import { navbarItems, myPageItems } from "@/mocks/navbarItem.mock";

// import { useUIStore } from "@/store/useUIStore"; // ✅ thêm dòng này
// import { usePathname } from "next/navigation"; // ✅ thêm dòng này
// import { useEffect } from "react";

// interface NavbarProps {
//     isOpen: boolean;
//     collapsed: boolean;
//     setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
// }

// const Navbar = ({ isOpen, collapsed, setCollapsed }: NavbarProps) => {
//     const { status, setStatus } = useUIStore(); // ✅ lấy status và setStatus từ store
//     const pathname = usePathname();

//     useEffect(() => {
//         if (pathname.startsWith("/community")) {
//             setStatus("MyPage");
//         } else {
//             setStatus("NoLogin"); // default
//         }
//     }, [pathname, setStatus]);


//     const isMyPage = status === "MyPage"; // ✅ xác định có đang ở MyPage không

//     return (
//         <div
//             className={cn(
//                 "z-[100] text-[20px] text-med-p fixed top-0 left-0 box-border h-screen shrink-0 overflow-y-auto border-r border-neutral-200 bg-white p-[12px] lg:sticky lg:translate-x-0 transition-transform duration-300 ",
//                 isOpen ? "translate-x-0" : "-translate-x-full",
//                 collapsed ? "w-[80px]" : "w-[248px]"
//             )}
//         >
//             <Logo collapsed={collapsed} />
//             <NavbarProfile collapsed={collapsed} />

//             <div className="max-h-[55rem] overflow-y-auto py-[2rem]">
//                 {isMyPage ? (
//                     <NavbarMyPage
//                         collapsed={collapsed}
//                         // onBack={() => setStatus("Login")}
//                         onBack={() => console.log("Back clicked")}
//                         // onBack={() => { /* không làm gì */ }}
//                         myPageItems={myPageItems}
//                     />

//                 ) : (
//                     navbarItems.map((item, index) => (
//                         <NavbarItem
//                             key={index}
//                             icon={item.icon}
//                             iconHover={item.iconHover}
//                             label={item.label}
//                             collapsed={collapsed}
//                             submenu={item.submenu}
//                         />
//                     ))
//                 )}
//             </div>

//             {/* Nút collapse */}
//             <div className="fixed bottom-[1.6rem] left-1/2 box-border w-[calc(100%-3.2rem)] -translate-x-1/2 transform rounded-[1rem] border border-neutral-200 p-[.2rem]">
//                 <button
//                     onClick={() => setCollapsed((prev) => !prev)}
//                     className={clsx(
//                         "flex w-full cursor-pointer items-center justify-center gap-[.8rem] rounded-[.8rem] border-[0.5px] border-b-0 border-neutral-200 py-[.8rem] text-center",
//                         collapsed ? "min-w-[4rem]" : ""
//                     )}
//                 >
//                     {collapsed ? (
//                         <CaretDoubleRight size={20} />
//                     ) : (
//                         <CaretDoubleLeft size={20} />
//                     )}
//                     <span
//                         className={clsx(
//                             "text-sx-p02 font-semibold text-neutral-100 transition-opacity duration-300",
//                             collapsed ? "hidden" : "inline-block"
//                         )}
//                     >
//                         메뉴 접기
//                     </span>
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default Navbar;

