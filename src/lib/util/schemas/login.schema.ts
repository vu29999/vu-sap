import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "이메일을 입력해주세요.") // Email required
        .email("이메일 주소를 다시 확인해 주세요."), // Invalid format
    password: z
        .string()
        .min(1, "비밀번호를 입력해주세요.")
        .min(6, "비밀번호가 올바르지 않습니다."),
});

export type LoginSchema = z.infer<typeof loginSchema>;
