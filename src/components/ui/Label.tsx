

"use client";

import clsx from "clsx";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, children, ...props }: LabelProps) {
    return (
        <label
            className={clsx(
                "text-neutral-100 text-sx-p02 mb-[1.2rem] block",
                className
            )}
            {...props}
        >
            {children}
        </label>
    );
}

