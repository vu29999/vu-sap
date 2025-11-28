"use client";
import { useSearchParams } from "next/navigation";
import SearchBox from "@/components/Search/SearchContent";
import { postItem } from "@/mocks/post.mock";
import Image from "next/image";
import Container from "@/components/layout/Container";

const Page = () => {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";

    const results = postItem.filter(
        (item) =>
            item?.title.toLowerCase().includes(query.toLowerCase()) ||
            item?.topic.toLowerCase().includes(query.toLowerCase()),
    );

    return (
        <section>
            <Container>
                <div className="p-[2rem] w-full min-h-[calc(100vh-12rem)]">
                    <h2 className="text-h3 mb-[2.4rem] font-medium text-neutral-100">
                        검색어
                    </h2>
                    {results.length > 0 ? (
                        <SearchBox results={results} />
                    ) : (
                        <div className="absolute top-1/2 left-1/2 flex translate-x-[-50%] translate-y-[-50%] transform flex-col items-center justify-center">
                            <Image
                                src="images/ico-nodata.svg"
                                width={76.19}
                                height={62.76}
                                className="mb-[1.2rem] h-[8rem] w-[8rem] opacity-30"
                                alt="icon nodata"
                            />
                            <h6 className="text-h6 font-semibold text-neutral-900">
                                검색 결과가 없어요
                            </h6>
                            <p className="text-sx-p text-neutral-500">
                                다른 키워드로 검색해 보세요!
                            </p>
                        </div>
                    )}
                </div>
            </Container>
        </section>
    );
};

export default Page;
