"use client";

import { forwardRef } from "react";
import Input, { InputProps } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import clsx from "clsx";

interface InputFormProps extends InputProps {
    label?: string;
    error?: string;
}

const InputForm = forwardRef<HTMLInputElement, InputFormProps>(
    ({ label, error, className, ...props }, ref) => {
        return (
            <div className="w-full">
                {label && <Label>{label}</Label>}

                <Input ref={ref} className={clsx(className, error && "border-error-main")} {...props} />

                {error && (
                    <p className="text-error-main text-sx-01 mt-[1.2rem]">{error}</p>
                )}
            </div>
        );
    }
);

InputForm.displayName = "InputForm";
export default InputForm;
