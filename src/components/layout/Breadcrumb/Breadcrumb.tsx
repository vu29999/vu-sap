import Link from "next/link";
import { } from "lucide-react"; // hoặc icon bạn thích

import { House, CaretRight } from "phosphor-react";

interface BreadcrumbProps {
    title: string;
}

export default function Breadcrumb({ title }: BreadcrumbProps) {
    return (
        <div className="flex items-center gap-[0.4rem] text-sm py-[2rem]">
            <Link href="/" className="flex items-center text-neutral-60 w-[20px] h-[20px] justify-center">
                <House size={16} />
            </Link>
            <span className="flex items-center text-neutral-60 w-[20px] h-[20px] justify-center"><CaretRight size={14} /></span>
            <span className="text-neutral-100 text-sx-p">{title}</span>
        </div>
    );
}