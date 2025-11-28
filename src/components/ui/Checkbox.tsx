"use client";

import { forwardRef } from "react";
import clsx from "clsx";

export type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
    uisize?: "sm" | "md"; // tuỳ, nhỏ / lớn
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, uisize = "md", ...props }, ref) => {
        return (
            <input
                ref={ref}
                type="checkbox"
                className={clsx(
                    `
                    relative appearance-none cursor-pointer
                    border-[0.2rem] border-[#EDEDED] rounded-[0.4rem]
                    checked:bg-[#001C54] checked:border-[#001C54]
                    checked:after:content-['✓'] checked:after:text-white
                    checked:after:absolute checked:after:top-[-0.3rem] checked:after:left-[0.1rem]
                    checked:after:text-[12px]
                    `,
                    uisize === "sm" && "w-[1.6rem] h-[1.6rem]",
                    uisize === "md" && "w-[2rem] h-[2rem] checked:after:!top-[-0.1rem] checked:after:!left-[0.2rem] checked:after:!text-[1.4rem]",
                    className
                )}
                {...props}
            />
        );
    }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;
