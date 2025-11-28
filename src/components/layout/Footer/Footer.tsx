import Container from "@/components/layout/Container";
import Image from "next/image";
import Link from "next/link";


const Footer = () => {
  return (
    <footer className="fixed bottom-0 z-[8] w-full border-t border-neutral-200 bg-white lg:sticky ">
      <Container>
        <div className="w-full lg:px-[2.4rem] py-[1rem] px-[1.6rem] ">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-[1rem] md:gap-[1rem] w-full">
            <div className="flex flex-wrap flex-col items-start gap-[1rem] sm:flex-row sm:items-center md:gap-[3.2rem]">
              <div className="text-[#001C54] flex items-center gap-[.8rem]">
                <Link
                  href="#"
                  className="text-sx-01 pr-[.8rem] font-medium"
                >
                  단축키
                </Link>
                <Link
                  href="#"
                  className="text-sx-01 pr-[.8rem] font-medium"
                >
                  <span className="pr-[.8rem]">|</span>공지사항
                </Link>
                <Link
                  href="/terms"
                  className="text-sx-01 pr-[.8rem] font-medium"
                >
                  <span className="pr-[.8rem]">|</span>이용약관
                </Link>
                <Link
                  href="/policy"
                  className="text-sx-01 pr-[.8rem] font-medium"
                >
                  <span className="pr-[.8rem]">|</span>개인정보 처리방침
                </Link>
              </div>
            </div>

            <div className="flex gap-[1.2rem] items-center">
              <span className="text-sm-p font-normal text-[#878787] text-[1.2rem] text-2">
                © 2025 SAPJOY. All rights reserved.
              </span>
              <Link
                href="https://talk.naver.com"
                target="_blank"
                className="hover:opacity-80"
              >
                <Image
                  src="/images/ico-talk.svg"
                  alt="Kakao"
                  width={20}
                  height={20}
                />
              </Link>
              <Link
                href="https://facebook.com"
                target="_blank"
                className="hover:opacity-80"
              >
                <Image
                  src="/images/ico-naver.svg"
                  alt="Facebook"
                  width={20}
                  height={20}
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
