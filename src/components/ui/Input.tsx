

"use client";

import { forwardRef } from "react";
import clsx from "clsx";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={clsx(
                    `
          text-sx-p w-full h-[4.4rem] text-neutral-100 bg-neutral-10 p-[1.2rem]
          placeholder:text-neutral-60 rounded-[1.2rem] border border-neutral-30
          focus:shadow-[0_0_0_0.4rem_#79A1FF52] focus:outline-neutral-100
        `,
                    className
                )}
                {...props}
            />
        );
    }
);

Input.displayName = "Input";
export default Input;

