"use client";

import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface ModuleSelectProps {
    value?: string;                 // cho phép undefined
    onChange: (value: string) => void;
    options: string[];
    placeholder?: string;
}



export default function ModuleSelect({ value, onChange, options, placeholder = "모듈 선택", }: ModuleSelectProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const selectedLabel = value && options.includes(value) ? value : placeholder;

    // 🔥 CLICK OUTSIDE TO CLOSE
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={ref}>
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="
          w-full h-[4.4rem] px-[1.4rem]
          rounded-[1rem] border border-neutral-30
          flex items-center justify-between
          text-left text-sx-p text-neutral-60 bg-neutral-10 p-[1.2rem]
        "
            >
                <span className="text-neutral-60">{selectedLabel}</span>
                <ChevronDown
                    size={20}
                    className={`text-neutral-100 transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>

            {/* Dropdown */}
            {open && (
                <div
                    className="absolute left-0 w-full
          rounded-[1rem] border border-neutral-30
          bg-white shadow-[0.6rem_0.6rem_3.2rem_0rem_#0000000F]
          z-10 py-[0.8rem] pl-[2.4rem] pr-[0.8rem]"
                >
                    <ul className="max-h-[24rem] pr-[1.2rem] overflow-y-auto custom-scrollbar">
                        {options.map((m) => {
                            const isActive = value === m;
                            return (
                                <li key={m}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            onChange(m);
                                            setOpen(false);
                                        }}
                                        className={`
                      w-full text-left px-[1.2rem] py-[0.8rem]
                      text-sx-p rounded-[0.8rem]
                      ${isActive
                                                ? "bg-[#F7F7F7] text-neutral-60"
                                                : "bg-neutral-10 text-neutral-100"
                                            }
                      hover:bg-[#F7F7F7] hover:text-neutral-60
                    `}
                                    >
                                        {m}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
}
