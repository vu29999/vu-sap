"use client";

import { usePathname } from "next/navigation";
import LayoutWrapper from "@/components/layout/LayoutWrapper";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const hideSidebar = ["/terms", "/policy"].includes(pathname); // Ẩn sidebar khi ở /terms

    return <LayoutWrapper hideSidebar={hideSidebar}>{children}</LayoutWrapper>;
}
