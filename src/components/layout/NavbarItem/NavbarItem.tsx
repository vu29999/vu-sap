import clsx from "clsx";
import Link from "next/link";
import { CaretDown, CaretRight } from "phosphor-react";
import { useState } from "react";

interface SubmenuItem {
    label: string;
    href: string;
}
interface NavbarItemProps {
    icon: React.ReactNode;
    iconHover?: React.ReactNode;
    label: string;
    submenu?: SubmenuItem[];
    collapsed?: boolean;
}

const NavbarItem = ({ icon, iconHover, label, submenu, collapsed }: NavbarItemProps) => {
    const [open, setOpen] = useState(false); // trạng thái submenu mở hay đóng
    const [hovered, setHovered] = useState(false); //hover icon
    const hasSubmenu = submenu && submenu.length > 0; // kiểm tra có submenu hay không

    const handleToggle = () => {
        if (hasSubmenu) setOpen(!open);
    };

    return (
        <>
            <div
                className={clsx(
                    "flex cursor-pointer items-center rounded-[.4rem] border-t border-transparent p-[.8rem] transition duration-300",
                    !collapsed ? "justify-baseline" : "justify-center",
                    {
                        " !border-neutral-30 bg-primary-surface ": open, // giữ hover style khi mở
                        "hover:border-neutral-30 hover:bg-primary-surface": !open, // chỉ hover khi chưa mở
                    },
                )}
                // border-top: 1px solid #ededed;
                onClick={handleToggle}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Arrow chỉ hiện nếu có submenu và không collapsed */}
                {!collapsed &&
                    hasSubmenu &&
                    (open ? (
                        <CaretDown size={20} weight="fill" className="pr-[.4rem]" />
                    ) : (
                        <CaretRight size={20} weight="fill" className="pr-[.4rem]" />
                    ))}

                <div className={clsx(!collapsed ? "pr-[.8rem]" : "pr-0")}>
                    {/* nếu đang hover hoặc submenu đang mở thì dùng iconHover */}
                    {hovered || open ? iconHover || icon : icon}
                </div>
                {/* Label ẩn nếu collapsed */}
                {!collapsed && (
                    <p className="text-sx-p leading-[1] text-neutral-100">{label}</p>
                )}
            </div>
            {/* 
      !collapsed	Sidebar không bị thu gọn
      hasSubmenu	Menu hiện tại có submenu
       */}
            {!collapsed && hasSubmenu && (
                <ul
                    className={clsx(
                        "overflow-hidden pl-[4.8rem] transition-all duration-300 ease-in-out",
                        open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
                    )}
                >
                    {submenu?.map((item, index) => {
                        return (
                            <li key={index}>
                                <Link
                                    href={item.href}
                                    title={item.label}
                                    className="text-neutral-100 font-medium text-sx-p block p-[.8rem]"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </>
    );
};

export default NavbarItem;
