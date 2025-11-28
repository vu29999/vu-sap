import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text?: string;
    className?: string;
    variant?: "primary" | "secondary";
    children?: React.ReactNode;
}

const Button = ({
    text,
    className = "",
    variant = "secondary",
    children,
    ...props
}: ButtonProps) => {
    const isDisabled = !!props.disabled;
    const base = `
    border-1
    border-[#ededed]
    rounded-[1rem]
    h-[4rem]
    flex
    items-center
    justify-center
    p-[.2rem]
    cursor-pointer
    transition-colors
    ${children && !isDisabled ? "hover:border-[#001c54]" : ""}
    disabled:bg-neutral-200
    disabled:text-neutral-500
    disabled:cursor-not-allowed
  `;
    const secondary = `bg-neutral-50 border-neutral-200 text-neutral-900`;
    const primary = `bg-layered-blue border-none text-white`;

    return (
        <button
            className={clsx(
                base,
                variant === "primary" ? primary : secondary,
                className,
            )}
            {...props}
        >
            {children ? (
                <span className="group flex h-full w-full items-center justify-center p-[.8rem]">
                    {children}
                </span>
            ) : (
                <span className="text-sx-p p-[.8rem]">{text}</span>
            )}
        </button>
    );
};

export default Button;
