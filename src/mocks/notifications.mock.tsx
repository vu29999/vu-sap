export interface NotificationItem {
    id: number;
    type: "follow" | "reply" | "post" | "reward" | "rankup";
    message: string;
    time: string;
    avatar?: string;
    unread?: boolean;
}

export const mockNotifications: NotificationItem[] = [
    {
        id: 1,
        type: "follow",
        message: "00000님이 회원님을 팔로우하기 시작했습니다.",
        time: "6시간 전",
        avatar: "/images/avatar-notify.svg",
        unread: true,
    },
    {
        id: 2,
        type: "reply",
        message: "000님이 회원님의 댓글에 답글을 남겼습니다.",
        time: "6시간 전",
        avatar: "/images/avatar-notify.svg",
        unread: true,
    },
    {
        id: 3,
        type: "reward",
        message: "00 참여 보상 포인트 100P가 적립되었습니다.",
        time: "6시간 전",
    },
    {
        id: 4,
        type: "post",
        message: "00000님이 방금 게시물을 작성했습니다.",
        time: "6시간 전",
        avatar: "/images/avatar-notify.svg",
        unread: true,
    },
    {
        id: 5,
        type: "rankup",
        message: "[글 제목]에 댓글이 달렸습니다.",
        time: "6시간 전",
        unread: true,
    },
    {
        id: 6,
        type: "rankup",
        message: "축하합니다! ‘Gold’ 등급으로 승급하셨습니다.",
        time: "6시간 전",
    },
    {
        id: 7,
        type: "reply",
        message: "000님이 회원님의 댓글에 답글을 남겼습니다.",
        time: "6시간 전",
        avatar: "/images/avatar-notify.svg",
        unread: true,
    },
];
