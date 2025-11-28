"use client";


// import LayoutWrapper from "@/components/layout/LayoutWrapper";
import Container from "@/components/layout/Container";
import BoardList from "@/components/sections/BoardList";
import { BoardListMock } from "@/mocks/BoardList.mock";

export default function Home() {
  return (
    <section>
      <Container>
        <div className=" min-h-[calc(100vh-12rem)]">
          {BoardListMock.map((sec) => (
            <BoardList key={sec.id} data={sec} />
          ))}
        </div>
      </Container>
    </section>

  );
}
