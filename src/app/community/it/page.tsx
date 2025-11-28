"use client";

import CardFollowing from "@/components/Card/CardFollowing";
import CardHotTag from "@/components/Card/CardHotTag";
import CardProfileRecommend from "@/components/Card/CardProfileRecommend";
import CardRanking from "@/components/Card/CardRanking";
import CardTagRecommend from "@/components/Card/CardTagRecommend";
import Container from "@/components/layout/Container";
import BtnFlow from "@/components/ui/BtnFlow";
import Button from "@/components/ui/Button";
// import Search from "@/components/ui/Search";
import { Circle, Play } from "phosphor-react";



export default function Home() {
    const profiles = [
        { name: "닉네임1", avatar: "/images/img-avatar.svg" },
        { name: "닉네임2", avatar: "/images/img-avatar.svg" },
        { name: "닉네임3", avatar: "/images/img-avatar.svg" },
        { name: "닉네임4", avatar: "/images/img-avatar.svg" },
        { name: "닉네임5", avatar: "/images/img-avatar.svg" },
    ];

    const tagRows = [
        ["#TEST", "#abap", "#bdc"],
        ["#오류 해결", "#abap"],
        ["#TEST", "#abap", "#bdc"],
        ["#오류 해결", "#abap"],
        ["#TEST", "#abap", "#bdc"],
    ];

    const rankings = [
        { name: "닉네임", avatar: "/images/img-avatar.svg", score: "1,050" },
        { name: "닉네임", avatar: "/images/img-avatar.svg", score: "300" },
        { name: "닉네임", avatar: "/images/img-avatar.svg", score: "250" },
        { name: "닉네임", avatar: "/images/img-avatar.svg", score: "150" },
        { name: "닉네임", avatar: "/images/img-avatar.svg", score: "5" },
    ];

    const tags = ["#태그이름", "#태그이름", "#태그이름", "#태그이름", "#태그이름"];

    const users = [
        { name: "Robbi Darwis", email: "robbidarwis@flowforge.com" },
        { name: "Liam Johnson", email: "liam@flowforge.com" },
        { name: "Sophia Martinez", email: "sophia@flowforge.com" },
        { name: "Oliver Thompson", email: "oliver@flowforge.com" },
        { name: "Emma Brown", email: "emma@flowforge.com" },
        { name: "Noah Davis", email: "noah@flowforge.com" },
    ];

    const hashtags = [
        { name: "#RFC" },
        { name: "#ODATA" },
        { name: "#RFC" },
        { name: "#SAPUI5" },
        { name: "#CDSView" },
        { name: "#ABAP" },
        { name: "#Fiori" },
        { name: "#BTP" },
        { name: "#UI5" },
        { name: "#HANA" },
        { name: "#Gateway" },
        { name: "#S4HANA" },
        { name: "#S4HANA" },
        { name: "#Cloud" },
    ];

    return (
        <Container>
            <p className="mb-[1.6rem] font-semibold text-med-p text-neutral-900">
                Test UI Components
            </p>
            <Button text="Button" />
            <br />
            <Button text="Button disabled" disabled={true} />
            <br />
            <Button>
                <Circle size={16} />
            </Button>
            <br />
            <Button disabled>
                <Circle size={16} />
            </Button>
            <br />
            <Button >
                <Play size={16} />
            </Button>
            <br />
            <Button text="Button-primary" variant="primary" />
            <br />
            {/* <Search placeholder="Reseach" /> */}
            <br />
            <BtnFlow className="justify-center gap-[.4rem]" />
            <br />
            <CardTagRecommend tags={tags} />
            <br />
            <CardProfileRecommend profiles={profiles} />
            <br />
            <CardFollowing profiles={profiles} users={users} hashtags={hashtags} />
            <br />
            <CardHotTag tagRows={tagRows} />
            <br />
            <CardRanking rankings={rankings} />
            <br />
        </Container>
    );
}
