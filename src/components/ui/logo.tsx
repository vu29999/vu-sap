import Image from "next/image"
import Link from "next/link";

interface LogoProps {
    collapsed?: boolean;
    href?: string
}
const Logo = ({ collapsed, href = "/" }: LogoProps) => {
    return (
        <div className="mb-[1.6rem]">
            <Link href={href}>
                <Image
                    src={
                        collapsed
                            ? "/images/sapjoy-logo-sort.svg"
                            : "/images/sapjoy-logo.svg"
                    }
                    alt="Sapjoy logo"
                    width={collapsed ? 56 : 92}
                    height={collapsed ? 56 : 32}
                    className="py=[.8rem]"
                />
            </Link>
        </div>
    )
}

export default Logo
