"use client";

import Image from "next/image";
import { ChatTeardropText, Eye, ThumbsUp } from "phosphor-react";
import Tag from "@/components/ui/Tag";
import Link from "next/link";


interface PostItem {
    id: number;
    author: string;
    title: string;
    topic: string;
    desc: string;
    createAt: string;
    tags: string[];
    views: number;
    comments: number;
    likes: number;
}

interface SearchBoxProps {
    results: PostItem[];
}

const SearchBox = ({ results }: SearchBoxProps) => {
    return (
        <div className="mt-8">
            <div className="mb-4 border-b-[.1rem] border-neutral-200">
                <p className="text-primary-400 text-med-p border-primary-400 flex w-max items-center gap-[.8rem] border-b-[.2rem] px-[.8rem] py-[.95rem] font-medium">
                    게시물{" "}
                    <span className="bg-primary-400 inline-block rounded-[.4rem] px-[.6rem] font-normal text-white">
                        {results.length}
                    </span>
                </p>
            </div>
            <ul>
                {results.map((item) => (
                    <li
                        key={item.id}
                        className="flex gap-[1.6rem] border-b-[.1rem] border-neutral-200 px-[1.2rem] py-[2rem]"
                    >
                        <div className="w-[4rem]">
                            <Image
                                src="/images/img-avatar.svg"
                                width={40}
                                height={40}
                                className="h-[4rem] w-[4rem] rounded-[50%]"
                                alt="avatar"
                            />
                        </div>
                        <div className="flex-1">
                            <div className="mb-[1rem] flex gap-[.8rem]">
                                <p className="text-med-p font-medium text-neutral-900">
                                    <Link href="#a">{item.author}</Link>
                                </p>
                                <p className="text-med-p font-medium text-neutral-500">
                                    <span>{item.topic}</span> | <span>{item.createAt}</span>
                                </p>
                            </div>
                            <h3 className="text-h6 mb-[1rem] font-semibold text-neutral-600">
                                <Link href="#a">{item.title}</Link>
                            </h3>
                            <p className="text-med-p mb-[1rem] line-clamp-2 font-normal text-neutral-900">
                                {item.desc}
                            </p>
                            <div className="flex flex-col justify-between gap-[1.8rem] md:flex-row md:items-center">
                                <ul className="flex-end flex items-center gap-[.8rem]">
                                    {item.tags.map((tag, index) => (
                                        <li key={index}>
                                            <Tag
                                                text={`#${tag}`}
                                                className="bg-primary-50 !rounded-[.4rem]"
                                            />
                                        </li>
                                    ))}
                                </ul>
                                <ul className="flex-end flex items-center gap-[1.6rem]">
                                    <li className="text-med-p flex items-center gap-[.6rem] font-medium text-neutral-500">
                                        <Eye size="1.4rem" />
                                        <span>{item.views}</span>
                                    </li>
                                    <li className="text-med-p flex items-center gap-[.6rem] font-medium text-neutral-500">
                                        <ChatTeardropText size="1.4rem" />
                                        <span>{item.comments}</span>
                                    </li>
                                    <li className="text-med-p flex items-center gap-[.6rem] font-medium text-neutral-500">
                                        <ThumbsUp size="1.4rem" />
                                        <span>{item.likes}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SearchBox;
