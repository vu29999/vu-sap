"use client";

import Image from "next/image";
import { Eye, ThumbsUp } from "phosphor-react";
import Tag from "@/components/ui/Tag";
import Link from "next/link";
import { Clock } from "@phosphor-icons/react";

interface PostItem {
    id: number;
    author: string;
    title: string;
    topic: string;
    desc: string;
    createAt: string;
    tags: string[];
    views: number;
    likes: number;
}

interface SearchBoxProps {
    results: PostItem[];
}

const SearchBox = ({ results }: SearchBoxProps) => {
    return (
        <div className="mt-8">
            <div className=" border-b-[.1rem] border-neutral-200">
                <p className="text-primary-main text-sx-p02 border-primary-main flex w-max items-center gap-[.8rem] border-b-[.2rem] px-[.8rem] py-[.95rem] font-medium">
                    게시물{" "}
                    <span className="bg-primary-main inline-block rounded-[.4rem] px-[.6rem] text-sx-01 text-white">
                        {results.length}
                    </span>
                </p>
            </div>
            <ul>
                {results.map((item) => (
                    <li
                        key={item.id}
                        className="flex gap-[1.6rem] border-b-[.1rem] border-neutral-30 px-[1.2rem] py-[2rem]"
                    >

                        <div className="flex-1">
                            <div className="mb-[1rem] flex gap-[.8rem] items-center">
                                <div className="text-sx-p02 text-neutral-100">
                                    <Link href="#a" className="flex gap-[.6rem] items-center">
                                        <div className="w-[2.5rem]">
                                            <Image
                                                src="/images/img-avatar.svg"
                                                width={25}
                                                height={25}
                                                className="rounded-[50%]"
                                                alt="avatar"
                                            />
                                        </div>
                                        {item.author}
                                    </Link>
                                </div>

                                <p className="text-sx-p02 text-neutral-60 flex items-center gap-[0.4rem]">
                                    <span className="flex gap-[0.4rem] items-center"><Clock size={16} /> {item.topic}</span> | <span>{item.createAt}</span>
                                </p>
                            </div>
                            <h3 className="text-sx-h4 mb-[0.4rem] font-semibold text-neutral-100">
                                <Link href="#a">{item.title}</Link>
                            </h3>
                            <p className="text-sx-p mb-[.8rem] line-clamp-1 text-neutral-60">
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
                                    <li className="text-sx-p02 flex items-center gap-[.6rem] font-medium text-neutral-60">
                                        <Eye size={14} />
                                        <span>{item.views}</span>
                                    </li>
                                    <li className="text-sx-p02 flex items-center gap-[.6rem] font-medium text-neutral-60">
                                        <ThumbsUp size={14} />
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
