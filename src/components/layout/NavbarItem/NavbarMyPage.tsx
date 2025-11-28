"use client";

import clsx from "clsx";
import { CaretLeft } from "phosphor-react";

interface NavbarMyPageProps {
    collapsed: boolean;
    onBack: () => void;
    myPageItems: {
        label: string;
        list: {
            href: string;
            icon: React.ReactNode;
            iconHover: React.ReactNode;
            label: string;
        }[];
    }[];
}

const NavbarMyPage = ({ collapsed, onBack, myPageItems }: NavbarMyPageProps) => {
    return (
        <div>
            {!collapsed && (
                <div className="flex justify-between items-center mb-[2rem]">
                    <button
                        className="text-sx-02 text-primary-main flex items-center gap-[0.5rem] cursor-pointer"
                        onClick={onBack}
                    >
                        <CaretLeft size={16} />
                        메인 메뉴로 돌아가기
                    </button>
                </div>
            )}

            <div className="space-y-[2.1rem]">
                {!collapsed && (
                    <p className="text-neutral-60 text-sx-p02 px-[0.8rem]">My Page</p>
                )}
                {myPageItems.map((section, idx) => (
                    <div key={idx}>
                        {!collapsed && (
                            <p className="text-neutral-100 text-sx-p mb-[1.2rem] px-[.8rem]">
                                {section.label}
                            </p>
                        )}
                        <ul>
                            {section.list.map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={item.href}
                                        className={clsx(
                                            "group flex cursor-pointer items-center rounded-[0.4rem] border-t border-transparent p-[.8rem] transition duration-300 justify-baseline hover:border-neutral-30 hover:bg-primary-surface",
                                            collapsed ? "justify-center" : "justify-start"
                                        )}
                                    >
                                        <div className="pr-[.8rem]">
                                            <span className="group-hover:hidden">{item.icon}</span>
                                            <span className="hidden group-hover:inline">
                                                {item.iconHover}
                                            </span>
                                        </div>
                                        {!collapsed && (
                                            <span className="text-sx-p font-medium text-neutral-100">
                                                {item.label}
                                            </span>
                                        )}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NavbarMyPage;
