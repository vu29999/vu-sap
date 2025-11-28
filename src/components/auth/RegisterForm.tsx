"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterSchema } from "@/lib/util/schemas/register.schemas";
import { ChevronRight } from "lucide-react";
import { Controller } from "react-hook-form";

import { Label } from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import InputForm from "@/components/form/InputForm";
import ModuleSelect from "@/components/form/ModuleSelect";

import Checkbox from "@/components/ui/Checkbox";

export default function RegisterForm() {
    const form = useForm<RegisterSchema>({
        resolver: zodResolver(registerSchema),
        mode: "onChange",
    });

    // const { register, handleSubmit, formState: { errors } } = form;

    const {
        register,
        handleSubmit,
        formState: { errors },
        trigger,
        control,
    } = form;

    const onSubmit = (data: RegisterSchema) => {
        console.log("SUBMIT:", data);
    };

    const [timeLeft, setTimeLeft] = useState(0); // giây
    const [error, setError] = useState("");
    const [step, setStep] = useState<1 | 2>(1);

    // const [moduleOpen, setModuleOpen] = useState(false);
    // Countdown auto
    useEffect(() => {
        if (timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    // format 00:31
    const formatTime = (sec: number) => {
        const m = String(Math.floor(sec / 60)).padStart(2, "0");
        const s = String(sec % 60).padStart(2, "0");
        return `${m}:${s}`;
    };

    const handleSendCode = () => {
        setTimeLeft(31); // 31 giây
        setError(""); // reset lỗi nếu có
    };

    const handleVerify = () => {
        // demo: kiểm tra sai
        setError("올바르지 않은 인증번호입니다. 인증번호를 확인해주세요.");
    };

    // 다음 단계 버튼 눌렀을 때
    const handleNextStep = async () => {
        // 필요하면 step1에서 validate 할 필드만 trigger
        const isValid = await trigger(["email"]); // email만 예시
        if (!isValid) return;
        setStep(2);
    };

    const currentStep = step;
    const totalSteps = 2;

    const MODULE_OPTIONS = [
        "CO",
        "MM",
        "SD",
        "PP",
        "HCM/HR",
        "QM",
        "PM",
        "PS",
        "BW/BI",
        "CRM",
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="">

            <div className="mb-[4rem]">
                <p className="text-neutral-100 text-sx-h4 mb-[0.4rem] font-semibold">회원가입</p>
                <div className="flex justify-between items-center">
                    <p className="text-neutral-60 text-sx-p">
                        Step {currentStep} of {totalSteps}
                    </p>

                    <div className="flex gap-[0.4rem]">
                        {/* step 1 */}
                        <div
                            className={`h-[0.6rem] w-[5.8rem] rounded-full ${step === 1 ? "bg-primary-main" : "bg-neutral-30"
                                }`}
                        />
                        {/* step 2 */}
                        <div
                            className={`h-[0.6rem] w-[5.8rem] rounded-full ${step === 2 ? "bg-primary-main" : "bg-neutral-30"
                                }`}
                        />
                    </div>

                </div>
            </div>

            <div className="flex flex-col gap-[1.6rem] mb-[2.4rem]">

                {/* EMAIL */}
                {step === 1 && (
                    <>

                        <InputForm
                            label="이메일"
                            type="email"
                            placeholder="이메일을 입력해주세요."
                            error={errors.email?.message}
                            {...register("email")}
                        />

                        {/* NAME */}

                        <InputForm
                            label="이름"
                            type="text"
                            placeholder="이름을 입력해주세요."

                        />

                        <div>

                            <Label>휴대폰 번호</Label>

                            <div className="flex gap-[1rem]">
                                <Input
                                    placeholder="01012345678"
                                    className=""
                                />

                                <button
                                    type="button"
                                    onClick={handleSendCode}
                                    className="
                                    w-[9rem] h-[4.4rem]
                                    rounded-[1.2rem] flex-none
                                    bg-neutral-30 text-neutral-60 text-sx-02 shadow-[0.6rem_0.6rem_3.2rem_0rem_#0000000F]
                                    hover:bg-primary-main hover:text-neutral-10 transition
                                "
                                >
                                    인증번호 재전송
                                </button>
                            </div>

                            <div className="flex gap-[1rem] mt-[1rem]">
                                <Input
                                    placeholder="인증번호를 입력해주세요."
                                    className=""
                                />

                                <button
                                    type="button"
                                    onClick={handleVerify}
                                    className="
                                    w-[9rem] h-[4.4rem]
                                    rounded-[1.2rem] flex-none
                                    bg-neutral-30 text-neutral-60 text-sx-02 shadow-[0.6rem_0.6rem_3.2rem_0rem_#0000000F]
                                    hover:bg-primary-main hover:text-neutral-10 transition
                                "
                                >
                                    인증하기
                                </button>
                            </div>
                            {(error || timeLeft > 0) && (
                                <div className="mt-[1.2rem]">
                                    {error && (
                                        <p className="text-error-main text-sx-01">
                                            {error}
                                        </p>
                                    )}

                                    {timeLeft > 0 && (
                                        <p className="text-error-main text-sx-01">
                                            유효시간 {formatTime(timeLeft)}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <Label>비밀번호</Label>
                            <InputForm
                                type="password"
                                placeholder="비밀번호를 입력해주세요."
                                className="mb-[0.8rem]"
                                error={errors.password?.message}
                                {...register("password")}
                            />
                            <InputForm
                                type="password"
                                placeholder="비밀번호를 다시 한번 입력해주세요."
                                className=""
                                error={errors.confirmPassword?.message}
                                {...register("confirmPassword")}
                            />
                            <p className="mt-[0.6rem] text-neutral-60 text-sx-01">영문, 숫자, 특수문자를 3가지 이상 포함 8자 이상 16자 이하로 입력해주세요.</p>
                        </div>

                        {/* nickname */}

                        <InputForm
                            label="닉네임"
                            type="text"
                            placeholder="닉네임을 입력해주세요."
                        />

                    </>
                )}


                {step === 2 && (
                    <>
                        {/* 총 경력 */}
                        <div>

                            <Label>총 경력</Label>

                            <div className="flex gap-[1.2rem] mb-[1.2rem]">
                                <label className="flex items-center gap-[0.8rem] text-sx-p02 text-neutral-100 cursor-pointer">
                                    <input
                                        type="radio"
                                        value="experienced"
                                        {...register("careerType")}
                                        className="cursor-pointer
                                            relative appearance-none w-[1.6rem] h-[1.6rem] 
                                            border-[0.2rem] border-[#EDEDED] rounded-[0.4rem]
                                            checked:bg-[#001C54] checked:border-[#001C54]
                                            checked:after:content-['✓'] checked:after:text-white
                                            checked:after:absolute checked:after:top-[-0.3rem] checked:after:left-[0.1rem]
                                            checked:after:text-[12px]
                                        "
                                    />
                                    경력 있음
                                </label>
                                <label className="flex items-center gap-[0.8rem] text-sx-p02 text-neutral-100 cursor-pointer">
                                    <input
                                        type="radio"
                                        value="newbie"
                                        {...register("careerType")}
                                        className="cursor-pointer
                                            relative appearance-none w-[1.6rem] h-[1.6rem]
                                            border-[0.2rem] border-[#EDEDED] rounded-[0.4rem]
                                            checked:bg-[#001C54] checked:border-[#001C54]
                                            checked:after:content-['✓'] checked:after:text-white
                                            checked:after:absolute checked:after:top-[-0.3rem] checked:after:left-[0.1rem]
                                            checked:after:text-[12px]
                                        "
                                    />
                                    신입 (무경력)
                                </label>
                            </div>

                            <div className="relative">
                                <Input
                                    type="number"
                                    placeholder=""
                                    className="text-right appearance-none pr-[2.7rem]"
                                    {...register("careerYear")}
                                />
                                <span className="text-sx-p text-neutral-60 absolute right-[1.2rem] top-[51%] -translate-y-1/2">년</span>
                            </div>
                        </div>

                        {/* 담당 모듈 */}
                        <div>

                            <Label>담당 모듈</Label>

                            <Controller
                                name="module"
                                control={control}
                                defaultValue=""
                                render={({ field }) => (
                                    <ModuleSelect
                                        value={field.value}
                                        onChange={field.onChange}
                                        options={MODULE_OPTIONS}
                                        placeholder="모듈 선택"
                                    />
                                )}
                            />


                        </div>


                        {/* 재직중인 회사 (선택) */}

                        <InputForm
                            label="재직중인 회사 (선택)"
                            type="text"
                            placeholder="현재 재직중인 회사명을 입력해주세요."
                            {...register("company")}
                        />

                        {/* 전체 동의 + 약관들 */}

                        <div className="">
                            <label className="flex items-center gap-[0.8rem] text-sx-p02 text-neutral-100 py-[1.6rem] border-b border-neutral-30 w-max cursor-pointer">
                                <Checkbox
                                    uisize="md"
                                    {...register("agreeAll")}
                                />
                                전체 동의
                            </label>

                            <div className="pt-[1.6rem] space-y-[1.6rem]">
                                {/* 1 */}

                                <div className="w-full flex items-center justify-between">
                                    {/* Checkbox + label */}
                                    <label className="flex items-center gap-[0.8rem] text-sx-02 text-neutral-60 cursor-pointer">
                                        <Checkbox
                                            uisize="sm"
                                            {...register("agreeTerms")}
                                        />

                                        (필수) sapjoy 이용약관 동의
                                    </label>

                                    {/* ChevronRight mở popup */}
                                    <button
                                        type="button"
                                        // onClick={() => setOpenTermsPopup(true)}  
                                        className=""
                                    >
                                        <ChevronRight size={18} className="text-neutral-60" />
                                    </button>
                                </div>


                                {/* 2 */}

                                <div className="w-full flex items-center justify-between">
                                    <label className="flex items-center gap-[0.8rem] text-sx-02 text-neutral-60 cursor-pointer">
                                        <Checkbox
                                            uisize="sm"
                                            {...register("agreePrivacy")}
                                        />
                                        (필수) sapjoy 개인정보 수집 및 이용 동의
                                    </label>
                                    <button
                                        type="button"
                                        className=""
                                    >
                                        <ChevronRight size={18} className="text-neutral-60" />
                                    </button>

                                </div>


                                {/* 3 */}

                                <div className="w-full flex items-center justify-between">
                                    <label className="flex items-center gap-[0.8rem] text-sx-02 text-neutral-60 cursor-pointer">
                                        <Checkbox
                                            uisize="sm"
                                            {...register("agreeMarketing")}
                                        />
                                        (선택) 마케팅 정보 수신 동의
                                    </label>
                                    <button
                                        type="button"
                                        className=""
                                    >
                                        <ChevronRight size={18} className="text-neutral-60" />
                                    </button>
                                </div>

                            </div>
                        </div>
                    </>
                )}


            </div>


            {/* BUTTON */}

            <button
                type={step === 1 ? "button" : "submit"}
                onClick={step === 1 ? handleNextStep : undefined}
                className="h-[4rem] w-full bg-neutral-30 text-neutral-60 text-sx-p02
                            shadow-[0.6rem_0.6rem_3.2rem_0rem_#0000000F] p-[0.8rem] rounded-[1rem]
                            text-center cursor-pointer hover:bg-primary-main hover:text-neutral-10 transition"
            >
                {step === 1 ? "다음 단계" : "회원가입"}
            </button>


        </form>
    );
}
