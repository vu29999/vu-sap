"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getRecentSearches, removeRecentSearch } from "@/lib/recentSearches";
import { X, ClockCounterClockwise } from "phosphor-react";

export default function RecentSearches() {
    const [keywords, setKeywords] = useState<string[]>([]);
    const router = useRouter();

    useEffect(() => {
        const load = () => setKeywords(getRecentSearches());

        load(); // Load ban đầu

        window.addEventListener("recentSearchUpdated", load);
        return () => window.removeEventListener("recentSearchUpdated", load);
    }, []);

    const handleClick = (term: string) => {
        router.push(`/search?q=${encodeURIComponent(term)}`);
    };

    const handleRemove = (term: string) => {
        removeRecentSearch(term);
        setKeywords((prev) => prev.filter((t) => t !== term));
    };

    if (keywords.length === 0) return null;

    return (
        <div className="absolute left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-lg shadow-md z-10">
            {keywords.map((term) => (
                <div
                    key={term}
                    className="flex justify-between items-center px-[1.2rem] py-[1rem] hover:bg-primary-surface cursor-pointer text-neutral-100 text-sx-p02"
                    onClick={() => handleClick(term)}
                >
                    <span className="flex gap-[1rem] items-center"><ClockCounterClockwise size={14} /> {term}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // ✅ chặn click lan lên div cha
                            handleRemove(term);
                        }}
                        className="text-neutral-100 hover:text-red-500 cursor-pointer p-[0.3rem] bg-neutral-10 rounded-full z-1 relative"
                    >
                        <X size={12} />
                    </button>
                </div>
            ))}
        </div>
    );
}
