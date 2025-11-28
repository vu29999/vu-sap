"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginSchema } from "@/lib/util/schemas/login.schema";
import { useLoginPopupStore } from "@/store/useLoginPopupStore";
import { useUIStore } from "@/store/useUIStore";
import InputForm from "@/components/form/InputForm";

export default function LoginForm() {
    const { setMode } = useLoginPopupStore();
    const { setStatus } = useUIStore();

    const form = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        mode: "onChange", // validate real-time
    });

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = form;

    const onSubmit = (data: LoginSchema) => {
        console.log("SUBMIT:", data);

        // ⭐ Form hợp lệ → chuyển sang trạng thái đã login
        setStatus("Login");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="">

            {/* EMAIL */}
            <div className="mb-[1.6rem]">
                <InputForm
                    type="email"
                    placeholder="이메일"
                    className=""
                    error={errors.email?.message}
                    {...register("email")}
                />
            </div>

            {/* PASSWORD */}
            <div>
                <InputForm
                    type="password"
                    placeholder="비밀번호"
                    className=""
                    error={errors.password?.message}
                    {...register("password")}
                />
            </div>

            <button
                type="button"
                // onClick={() => openForgotPassword()}
                className="text-primary-main text-sx-p02 text-right mt-[1.2rem] float-right cursor-pointer "
            >
                비밀번호 찾기
            </button>

            <button type="submit" className="h-[4rem] w-full mt-[2.4rem] bg-neutral-30 text-neutral-60 text-sx-p02 shadow-[6px_6px_32px_0px_#0000000F] p-[0.8rem] inline-block rounded-[10px] text-center relative cursor-pointer
            hover:bg-primary-main hover:text-neutral-10 transition
            ">
                로그인
            </button>
            <div className="flex items-center justify-between gap-[1rem] border-t border-neutral-40 mt-[4rem] pt-[4rem]">
                <p className="text-sx-p text-neutral-60">아직 회원이 아닌가요?</p>
                <button
                    type="button" onClick={() => setMode("register")}
                    className="h-[4rem] py-[0.8rem] px-[1.55rem] inline-block rounded-[10px] text-neutral-100 text-sx-p02 text-right float-right cursor-pointer border border-neutral-30 shadow-[6px_6px_32px_0px_#0000000F]"
                >
                    회원가입
                </button>
            </div>

        </form>
    );
}
