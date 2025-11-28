
export interface Profile {
    name: string;
    avatar: string;
}

export interface Rankings {
    name: string;
    avatar: string;
    score: string;
}

export const profiles: Profile[] = [
    { name: "닉네임1", avatar: "/images/img-avatar.svg" },
    { name: "닉네임2", avatar: "/images/img-avatar.svg" },
    { name: "닉네임3", avatar: "/images/img-avatar.svg" },
    { name: "닉네임4", avatar: "/images/img-avatar.svg" },
    { name: "닉네임5", avatar: "/images/img-avatar.svg" },
];

export const rankings: Rankings[] = [
    { name: "닉네임", avatar: "/images/img-avatar.svg", score: "1,050" },
    { name: "닉네임", avatar: "/images/img-avatar.svg", score: "300" },
    { name: "닉네임", avatar: "/images/img-avatar.svg", score: "250" },
    { name: "닉네임", avatar: "/images/img-avatar.svg", score: "150" },
    { name: "닉네임", avatar: "/images/img-avatar.svg", score: "5" },
];

export const tagRows = [
    ["#TEST", "#abap", "#bdc"],
    ["#오류 해결", "#abap"],
    ["#TEST", "#abap", "#bdc"],
    ["#오류 해결", "#abap"],
];