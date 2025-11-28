import { Roboto_Condensed, Noto_Sans_KR, Preahvihear } from "next/font/google";
import localFont from "next/font/local";

export const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
});
export const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
});
export const preahvihear = Preahvihear({
  subsets: ["latin"],
  weight: "400",
});

// Pretendard
export const pretendard = localFont({
  src: [
    {
      path: "../../public/fonts/Pretendard-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/Pretendard-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

// Pretendard GOV
export const pretendardGOV = localFont({
  src: [
    {
      path: "../../public/fonts/PretendardGOV-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/PretendardGOV-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});

// Paperlogy
export const paperlogy = localFont({
  src: [
    {
      path: "../../public/fonts/Paperlogy-1Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-2ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-3Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-4Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-5Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-6SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-7Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-8ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/Paperlogy-9Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
});
