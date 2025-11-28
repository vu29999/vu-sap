'use client';

import React, { useRef, useState, useEffect } from "react";
import Container from "@/components/layout/Container";
import Search from "@/components/ui/Search";
import { addRecentSearch } from "@/lib/recentSearches";
import RecentSearches from "@/components/Search/RecentSearches";
import { useRouter, useSearchParams } from "next/navigation";
import { useUIStore } from "@/store/useUIStore";
// import Link from "next/link";
import PopupNotification from "@/components/popup/PopupNotification";
import PopupUserMenu from "@/components/popup/PopupUserMenu";

// import { Calendar } from "lucide-react";
import { usePopupStore } from "@/store/usePopupStore";
import PopupCalendar from "@/components/popup/PopupCalendar";
import { mockNotifications } from "@/mocks/notifications.mock";

import { useLoginPopupStore } from "@/store/useLoginPopupStore";

import { CalendarBlank, BellRinging, Bell } from "@phosphor-icons/react";
import Image from "next/image";

const Header = ({ collapsed }: { collapsed: boolean }) => {
  const { status } = useUIStore();
  const { openLogin, openRegister } = useLoginPopupStore();
  // const isLogin = status === "Login";
  const isLogin = status !== "NoLogin";


  const headerWidth = collapsed
    ? "w-[calc(100%-80px)]"
    : isLogin
      ? "w-[calc(100%-248px)]"
      : "w-[calc(100%-248px)]";

  // const [open, setOpen] = useState(false);


  const [isNotificationOpen, setNotificationOpen] = useState(false);
  const bellRef = useRef<HTMLButtonElement>(null);
  // 🔹 Đếm số thông báo chưa đọc
  const unreadCount = mockNotifications.filter(n => n.unread).length;

  const [openUser, setOpenUser] = useState(false);
  const userRef = useRef<HTMLButtonElement>(null);

  const { toggleCalendar } = usePopupStore();

  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [searchTerm, setSearchTerm] = useState(query);
  const [showRecentSearches, setShowRecentSearches] = useState(false);

  useEffect(() => {
    setSearchTerm(query);
  }, [query]);

  const handleSearch = () => {
    const trimmed = searchTerm.trim();
    if (trimmed) {
      addRecentSearch(trimmed); // lưu mà không trùng
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <header className="h-[7.8rem] w-full  " >
      <Container>
        <div
          className={`z-[98] fixed top-0 block border-b border-neutral-30 py-[1.6rem] bg-neutral-10 pr-[3.2rem] pl-[2rem] max-lg:box-border max-lg:pr-[1.6rem] max-lg:pl-[1.6rem] max-lg:w-full ${headerWidth} 
            }`}
        >
          {/* ${isLogin ? "w-[calc(100%-300px)] box-content" : "w-[calc(100%-248px)] box-border" */}
          <div className="relative flex justify-between items-center max-lg:gap-[2rem] max-md:flex-col-reverse max-md:items-end max-md:gap-[1.2rem]">

            <div className={`w-full relative ${isLogin ? "lg:w-[calc(100%-268px)]" : "lg:w-[calc(100%-216px)]"
              }`}>
              <Search
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search"
                onFocus={() => setShowRecentSearches(true)}
                onBlur={() => setTimeout(() => setShowRecentSearches(false), 200)} // Delay để kịp click
                handleSearch={handleSearch}
              />
              {showRecentSearches && <RecentSearches />}
            </div>

            {!isLogin && (
              <div className="flex items-center gap-[1.2rem] max-lg:flex-none">
                {/* Nút 로그인 */}
                {/* <Link
                  href="/login"
                  className="px-[0.93rem] py-[0.93rem] text-sx-p border rounded-[1rem] border-neutral-30 font-medium text-neutral-100 bg-neutral-10 hover:bg-gray-100 transition"
                >
                  로그인
                </Link> */}

                <button
                  onClick={openLogin}
                  className="px-[0.93rem] py-[0.93rem] text-sx-p border rounded-[1rem] border-neutral-30 font-medium text-neutral-100 bg-neutral-10 hover:bg-gray-100 transition"
                >
                  로그인
                </button>

                {/* Nút 회원가입 */}
                <button
                  onClick={openRegister}
                  className="px-[1.03rem] py-[1.03rem] text-sx-p rounded-[1rem] font-medium text-neutral-10 shadow-[6px_6px_32px_0px_#0000000F] [background:linear-gradient(0deg,#001C54,#001C54),linear-gradient(165.96deg,rgba(0,0,0,0.1)_43.87%,rgba(0,0,0,0.4)_92.5%)]"
                >
                  회원가입
                </button>

              </div>
            )}
            {isLogin && (
              <div className="relative flex items-center max-lg:flex-none">
                <div className="relative flex gap-[1.2rem]">
                  <button
                    onClick={toggleCalendar}
                    // onClick={() => setOpen((prev) => !prev)}
                    className="hover:bg-neutral-10 rounded-[0.8rem] w-[4rem] h-[4rem] text-center shadow-[6px_6px_32px_0px_#0000000F] justify-items-center border border-[#EDEDED]"
                  >
                    <CalendarBlank size={17} className="text-neutral-100 cursor-pointer" />
                  </button>

                  {unreadCount > 0 ? (
                    <button
                      ref={bellRef}
                      onClick={() => setNotificationOpen(prev => !prev)}
                      className="hover:bg-neutral-10 rounded-[0.8rem] py-[0.8rem] pr-[1rem] pl-[1rem] min-w-[4rem] h-[4rem] text-center shadow-[6px_6px_32px_0px_#0000000F] justify-items-center border border-[#EDEDED] flex justify-center items-center gap-[5px]"
                    >
                      <BellRinging size={17} className="text-neutral-100 cursor-pointer" />
                      <span className="text-sx-p02 text-neutral-100 leading-none">{unreadCount}</span>
                    </button>
                  ) : (
                    // 🩶 Nếu không có thông báo mới
                    <button
                      ref={bellRef}
                      onClick={() => setNotificationOpen(prev => !prev)}
                      className="hover:bg-neutral-10 rounded-[0.8rem] w-[4rem] h-[4rem] text-center shadow-[6px_6px_32px_0px_#0000000F] justify-items-center border border-[#EDEDED]"
                    >
                      <Bell size={17} className="text-neutral-100 cursor-pointer" />
                    </button>
                  )}

                  <PopupCalendar

                  />
                  <PopupNotification
                    isOpen={isNotificationOpen}
                    onClose={() => setNotificationOpen(false)}
                    triggerRef={bellRef}
                  />
                  <div>
                    <button
                      ref={userRef}
                      onClick={() => setOpenUser((prev) => !prev)}
                      className="flex items-center gap-[0.8rem] cursor-pointer"
                    >

                      <Image
                        src="/images/img-avatar.svg"
                        width={32}
                        height={32}
                        className="!h-[4rem] object-contain"
                        alt="avatar"
                      />
                      <p className="text-sx-02 text-neutral-100 mt-[2px]">vu</p>
                      <Image
                        src="/images/ico-CaretDown.png"
                        width={16}
                        height={16}
                        className="!h-[4rem] object-contain"
                        alt="avatar"
                      />

                    </button>
                    {/* <UserMenu /> */}
                    <PopupUserMenu
                      isOpen={openUser}
                      onClose={() => setOpenUser(false)}
                      triggerRef={userRef}
                    />
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
