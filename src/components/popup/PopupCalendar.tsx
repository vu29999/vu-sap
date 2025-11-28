
'use client';
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { usePopupStore } from "@/store/usePopupStore";
import { useState } from "react";
import dayjs from "dayjs";
import { createPortal } from "react-dom";

export default function PopupCalendar() {
    const { calendarOpen, toggleCalendar } = usePopupStore();
    const [currentDate, setCurrentDate] = useState(dayjs());

    const checkedDays = [10, 11, 12, 13, 14];

    if (!calendarOpen) return null;

    const year = currentDate.year();
    const month = currentDate.month();
    const daysInMonth = currentDate.daysInMonth();
    const startDay = currentDate.startOf("month").day(); // 0=Sunday
    const prevMonth = currentDate.subtract(1, "month");
    const nextMonth = currentDate.add(1, "month");
    const prevMonthDays = prevMonth.daysInMonth();

    // Ngày của tháng trước hiển thị mờ
    const prevDays = Array.from({ length: startDay }).map(
        (_, i) => prevMonthDays - startDay + i + 1
    );

    // Ngày của tháng hiện tại
    const currentDays = Array.from({ length: daysInMonth }).map((_, i) => i + 1);

    // Tính ngày còn thiếu để đủ 6 hàng (35 ô)
    const totalCells = prevDays.length + currentDays.length;
    const totalSlots = totalCells > 35 ? 42 : 35;
    const nextDaysCount = totalSlots - totalCells;
    const nextDays = Array.from({ length: nextDaysCount }).map((_, i) => i + 1);

    return createPortal(
        <div className="fixed inset-0 flex items-center justify-center bg-[rgba(16,16,16,0.24)] z-105">
            <div className="bg-white w-[43.2rem] rounded-2xl shadow-xl p-[1.6rem] relative">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-6 p-[0.8rem]">
                    <span className="text-sx-p text-primary-main bg-primary-surface rounded-[4px] px-[0.8rem] py-[0.4rem] mb-[1.6rem]">
                        출석체크
                    </span>
                    <h2 className="text-h3 font-medium mb-[0.8rem]">출석 체크하고 포인트 받으세요!</h2>
                    <p className="text-sx-p text-neutral-60">
                        매일 출석체크 50P, 7일 연속 출석체크 시 추가 100P 지급
                    </p>
                    <button
                        onClick={toggleCalendar}
                        className="absolute top-[1.6rem] right-[1.6rem] text-neutral-100 p-[0.6rem] border border-neutral-30 rounded-[1rem] cursor-pointer"
                    >
                        <X size={16} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Calendar */}
                <div className="border rounded-xl p-[1.6rem]">
                    {/* Month control */}

                    <div className="flex justify-between items-center mb-[1.6rem] bg-neutral-20 rounded-[0.8rem] p-[0.8rem]">
                        <button
                            onClick={() => setCurrentDate(prevMonth)}
                            className="rounded-[0.4rem] border border-neutral-30 bg-neutral-10 hover:bg-neutral-100 hover:text-neutral-10 px-[0.2rem] py-[0.2rem] cursor-pointer"
                        >
                            <ChevronLeft size={18} strokeWidth={1.5} />
                        </button>
                        <span className="text-sx-p02 text-neutral-100">
                            {year}년 {month + 1}월
                        </span>
                        <button
                            onClick={() => setCurrentDate(nextMonth)}
                            className="rounded-[0.4rem] border border-neutral-30 bg-neutral-10 hover:bg-neutral-100 hover:text-neutral-10 px-[0.2rem] py-[0.2rem] cursor-pointer"
                        >
                            <ChevronRight size={18} strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Weekdays */}
                    <div className="grid grid-cols-7 text-center text-sx-p text-neutral-60 mb-[1.6rem]">
                        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                    </div>

                    <div className="grid grid-cols-7 gap-y-[0.31rem] text-center text-sx-p text-neutral-100">
                        {/* prev month days (mờ) */}
                        {prevDays.map((day) => (
                            <span
                                key={`prev-${day}`}
                                className="w-[3.6rem] h-[3.6rem] rounded-full flex items-center justify-center mx-auto font-normal text-neutral-40 my-[0.64rem]"
                            >
                                {day}
                            </span>
                        ))}

                        {/* current month days */}
                        {currentDays.map((day) => {
                            const isChecked = checkedDays.includes(day);
                            return (
                                <button
                                    key={`cur-${day}`}
                                    className={`w-[3.6rem] h-[3.6rem] rounded-full flex items-center justify-center mx-auto font-normal cursor-pointer transition-all duration-300 ease-in-out my-[0.64rem]
                    ${isChecked
                                            ? "bg-primary-hover text-neutral-10"
                                            : "hover:bg-primary-hover hover:text-neutral-10"}
                  `}
                                >
                                    {day}
                                </button>
                            );
                        })}

                        {/* next month days (mờ) */}
                        {nextDays.map((day) => (
                            <span
                                key={`next-${day}`}
                                className="w-[3.6rem] h-[3.6rem] rounded-full flex items-center justify-center mx-auto text-neutral-40 my-[0.64rem]"
                            >
                                {day}
                            </span>
                        ))}
                    </div>


                </div>

                {/* Bottom button */}
                <div className="text-center">
                    <button className="text-sx-p02 mt-[1.6rem] py-[1rem] px-[1.64rem] rounded-lg bg-primary-main text-neutral-10 cursor-pointer">
                        출석체크 하기
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
}

