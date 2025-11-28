// import { BookOpenTextIcon } from "lucide-react";
import {
    ChatsTeardrop, Question, GraduationCap, TreeStructure, BookOpen,
    UserCircle, Crown, Sparkle, Notebook, NotePencil, ChatTeardropText, BookmarkSimple, GearSix
    // PlusCircle,
} from "phosphor-react";

import Image from "next/image";
import icoPlus from '../../public/images/ico-menu-plu.png';

export const navbarItems = [
    {
        label: "커뮤니티",
        href: "#",
        icon: <ChatsTeardrop size={20} />,
        iconHover: <ChatsTeardrop size={20} weight="fill" />,
        submenu: [
            {
                label: "오늘의 SAP",
                href: "/community/today",
            },
            {
                label: "IT 개발 이야기",
                href: "/community/it",
            },
        ],
    },
    {
        label: "Q&A",
        href: "#",
        icon: <Question size={20} />,
        iconHover: <Question size={20} weight="fill" />,
        submenu: [
            {
                label: "SAP Tech",
                href: "/qna/tech",
            },
            {
                label: "커리어",
                href: "#",
            },
        ],
    },
    {
        label: "지식",
        href: "#",
        icon: <GraduationCap size={20} />,
        iconHover: <GraduationCap size={20} weight="fill" />,
        submenu: [
            {
                label: "SAP 뉴스",
                href: "#",
            },
            {
                label: "정보",
                href: "#",
            },
            {
                label: "Onepaper",
                href: "#",
            },
            {
                label: "트렌드",
                href: "#",
            },
            {
                label: "팁",
                href: "#",
            },
        ],
    },
    {
        label: "교육",
        href: "#",
        icon: <BookOpen size={20} />,
        iconHover: <BookOpen size={20} weight="fill" />,
        submenu: [
            {
                label: "자격증 / 강좌 정보",
                href: "#",
            },
        ],
    },
    {
        label: "ABAP 3.0",
        icon: <TreeStructure size={20} />,
        iconHover: <TreeStructure size={20} weight="fill" />,
        submenu: [
            {
                label: "저자에게 남기는 질문",
                href: "#",
            },
            {
                label: "교재 소스",
                href: "#",
            },
        ],
    },
    {
        label: "더 많은 소통하기",
        icon: <Image src={icoPlus} alt="plus icon" width={18} height={18} />,

    },
];


export const myPageItems = [
    {
        label: "내 정보",
        list: [
            {
                label: "프로필",
                href: "/my-info/profile",
                icon: <UserCircle size={20} />,
                iconHover: <UserCircle size={20} weight="fill" />
            },
            {
                label: "회원등급",
                href: "#", icon: <Crown size={20} />,
                iconHover: <Crown size={20} weight="fill" />
            },
            {
                label: "포인트",
                href: "#",
                icon: <Sparkle size={20} />,
                iconHover: <Sparkle size={20} weight="fill" />
            },
        ],
    },
    {
        label: "내 활동",
        list: [
            {
                label: "이력서",
                href: "#",
                icon: <Notebook size={20} />,
                iconHover: <Notebook size={20} weight="fill" />
            },
            {
                label: "게시글",
                href: "#",
                icon: <NotePencil size={20} />,
                iconHover: <NotePencil size={20} weight="fill" />
            },
            {
                label: "댓글단 글",
                href: "#",
                icon: <ChatTeardropText size={20} />,
                iconHover: <ChatTeardropText size={20} weight="fill" />
            },
            {
                label: "북마크",
                href: "#",
                icon: <BookmarkSimple size={20} />,
                iconHover: <BookmarkSimple size={20} weight="fill" />
            },
        ],
    },
    {
        label: "설정",
        list: [{
            label: "계정 관리",
            href: "#",
            icon: <GearSix size={20} />,
            iconHover: <GearSix size={20} weight="fill" />
        }],
    },
];

