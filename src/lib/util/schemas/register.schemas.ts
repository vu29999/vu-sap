// import { z } from "zod";

// export type RegisterSchema = z.infer<typeof registerSchema>;

// export const registerSchema = z.object({
//     email: z
//         .string()
//         .min(1, "이메일을 입력해주세요.")
//         .email("이메일 주소를 다시 확인해 주세요."),
//     password: z
//         .string()
//         .min(1, "비밀번호를 입력해주세요.")
//         .min(6, "비밀번호가 올바르지 않습니다."),
//     confirmPassword: z
//         .string()
//         .min(1, "비밀번호 확인을 입력해주세요.")


// }).refine(data => data.password === data.confirmPassword, {
//     message: "비밀번호가 일치하지 않습니다.",
//     path: ["confirmPassword"],
// });

// export type RegisterSchema = z.infer<typeof registerSchema>;

import { z } from "zod";

export const registerSchema = z
    .object({
        email: z
            .string()
            .min(1, "이메일을 입력해주세요.")
            .email("이메일 주소를 다시 확인해 주세요."),
        password: z
            .string()
            .min(1, "비밀번호를 입력해주세요.")
            .min(6, "비밀번호가 올바르지 않습니다."),
        confirmPassword: z
            .string()
            .min(1, "비밀번호 확인을 입력해주세요."),

        // ---------- STEP 2 FIELD ----------
        // 총 경력 유형: 경력 있음 / 신입
        careerType: z.enum(["experienced", "newbie"]).optional(),

        // 총 경력 년수
        careerYear: z.string().optional(),

        // 담당 모듈
        module: z.string().optional(),

        // 재직중인 회사 (선택)
        company: z.string().optional(),

        // 동의 체크박스들
        agreeAll: z.boolean().optional(),
        agreeTerms: z.boolean().optional(),       // (필수) 로 체크 조건 줄 거면 refine thêm
        agreePrivacy: z.boolean().optional(),     // (필수)
        agreeMarketing: z.boolean().optional(),   // (선택)
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "비밀번호가 일치하지 않습니다.",
        path: ["confirmPassword"],
    });

export type RegisterSchema = z.infer<typeof registerSchema>;
