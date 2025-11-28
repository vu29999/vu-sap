"use client";

import Link from "next/link";
import { BoardListData } from "@/mocks/BoardList.mock";
import { Eye, MessageCircle, ThumbsUp, ArrowRight } from "lucide-react";

interface BoardListProps {
  data: BoardListData;
}

export default function BoardList({ data }: BoardListProps) {
  return (
    <div className="pb-[1.2rem] last:pb-0">
      {/* Header post List*/}
      <div className="flex justify-between items-center py-[0.9rem] px-[2rem] border-b border-neutral-40 bg-neutral-20">
        <div className="flex items-center gap-[0.6rem]">
          <span>{data.icon}</span><p className="text-h6 font-medium pt-[.1rem]"> {data.name}</p>
        </div>

        <Link className="cursor-pointer pr-[.3rem]" href="#a" title="new window">
          <ArrowRight size={18} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Post List */}
      <div>
        {data.posts.map((p) => (
          <div
            key={p.id}
            className="
              flex items-center justify-between gap-[1rem]
              py-[.9rem] border-b border-neutral-30 last:border-none flex-shrink
            "
          >
            {/* Left: Title */}
            <div className="w-[65%] min-w-0  pl-[2.4rem]">
              <Link className="" href={p.href} title="new window">
                <p className="text-sx-p02 text-neutral-100 truncate">
                  {p.title}
                </p>
              </Link>
            </div>

            <div className="flex items-center gap-[0.5rem] justify-around shrink-0 min-w-[17.5%]">
              <p className="text-sx-p02 text-neutral-60">
                {p.author}
              </p>
              <p className="text-sx-p02 text-neutral-60">
                {p.date}
              </p>
            </div>


            {/* Right: Stats */}
            <div className="flex items-center gap-[1rem] justify-around shrink-0 text-neutral-60 text-sx-p02 min-w-[17.5%]">
              <div className="flex items-center gap-[0.6rem]">
                <Eye size={16} /> <span>{p.views}</span>
              </div>
              <div className="flex items-center gap-[0.6rem]">
                <MessageCircle size={16} /> <span>{p.comments}</span>
              </div>
              <div className="flex items-center gap-[0.6rem]">
                <ThumbsUp size={16} /> <span>{p.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
