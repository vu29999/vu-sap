import {
    ChatsTeardrop, Question, GraduationCap, TreeStructure,
    // PlusCircle,
} from "phosphor-react";

import { ReactNode } from "react";

export interface PostItem {
    id: number;
    title: string;
    author: string;
    date: string;
    views: number;
    comments: number;
    likes: number;
    href: string;
}

export interface BoardListData {
    id: number;
    name: string;
    icon: ReactNode;
    posts: PostItem[];
    href02: string;
}

export const BoardListMock: BoardListData[] = [
    {
        id: 1,
        name: "커뮤니티",
        href02: "#a",
        icon: <ChatsTeardrop size={18} weight="fill" />,
        posts: Array(5).fill(0).map((_, i) => ({
            id: i,
            title: "TEST서버에선만 BDC 결과가 표시되지 않습니다.",
            author: "닉네임",
            date: "2025.11.25",
            href: "#a",
            views: 10,
            comments: 10,
            likes: 10
        }))
    },
    {
        id: 2,
        name: "Q&A",
        href02: "#a",
        icon: <Question size={18} weight="fill" />,
        posts: Array(5).fill(0).map((_, i) => ({
            id: i,
            title: "TEST서버에선만 BDC 결과가 표시되지 않습니다.",
            author: "닉네임",
            date: "2025.11.25",
            href: "#a",
            views: 10,
            comments: 10,
            likes: 10
        }))
    },
    {
        id: 3,
        name: "지식",
        href02: "#a",
        icon: <GraduationCap size={18} weight="fill" />,
        posts: Array(5).fill(0).map((_, i) => ({
            id: i,
            title: "TEST서버에선만 BDC 결과가 표시되지 않습니다.",
            author: "닉네임",
            date: "2025.11.25",
            href: "#a",
            views: 10,
            comments: 10,
            likes: 10
        }))
    },
    {
        id: 4,
        name: "ABAP 3.0",
        href02: "#a",
        icon: <TreeStructure size={18} weight="fill" />,
        posts: [
            {
                id: 1,
                title: "TEST서버에선만 BDC 결과가 표시되지 않습니다. 01",
                author: "닉네임",
                date: "2025.11.25",
                href: "#a",
                views: 10,
                comments: 10,
                likes: 10
            },
            {
                id: 2,
                title: "TEST서버에선만 BDC 결과가 표시되지 않습니다. 02",
                author: "닉네임",
                date: "2025.11.25",
                href: "#a",
                views: 5,
                comments: 2,
                likes: 1
            },
            {
                id: 3,
                title: "TEST서버에선만 BDC 결과가 표시되지 않습니다. 03",
                author: "닉네임",
                date: "2025.11.25",
                href: "#a",
                views: 9,
                comments: 2,
                likes: 3
            },
        ]
    }
];
