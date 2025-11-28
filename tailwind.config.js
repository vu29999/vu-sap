/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    // Ghi đè mọi giá trị kích thước mặc định để phù hợp với font-size: 62.5%
    // Điều này đảm bảo các class h-4, w-4, p-4, v.v. sẽ sử dụng đơn vị rem

    // Cấu hình spacing để 1 unit = 0.4rem (4px khi font-size: 62.5%)
    spacing: {
      px: "1px",
      0: "0px",
      0.5: "0.2rem", // 2px
      1: "0.4rem", // 4px
      1.5: "0.6rem", // 6px
      2: "0.8rem", // 8px
      2.5: "1rem", // 10px
      3: "1.2rem", // 12px
      3.5: "1.4rem", // 14px
      4: "1.6rem", // 16px
      5: "2rem", // 20px
      6: "2.4rem", // 24px
      7: "2.8rem", // 28px
      8: "3.2rem", // 32px
      9: "3.6rem", // 36px
      10: "4rem", // 40px
      11: "4.4rem", // 44px
      12: "4.8rem", // 48px
      14: "5.6rem", // 56px
      16: "6.4rem", // 64px
      20: "8rem", // 80px
      24: "9.6rem", // 96px
      28: "11.2rem", // 112px
      32: "12.8rem", // 128px
      36: "14.4rem", // 144px
      40: "16rem", // 160px
      44: "17.6rem", // 176px
      48: "19.2rem", // 192px
      52: "20.8rem", // 208px
      56: "22.4rem", // 224px
      60: "24rem", // 240px
      64: "25.6rem", // 256px
      72: "28.8rem", // 288px
      80: "32rem", // 320px
      96: "38.4rem", // 384px
    },
    height: (theme) => ({
      auto: "auto",
      ...theme("spacing"),
      "1/2": "50%",
      "1/3": "33.333333%",
      "2/3": "66.666667%",
      "1/4": "25%",
      "2/4": "50%",
      "3/4": "75%",
      "1/5": "20%",
      "2/5": "40%",
      "3/5": "60%",
      "4/5": "80%",
      "1/6": "16.666667%",
      "2/6": "33.333333%",
      "3/6": "50%",
      "4/6": "66.666667%",
      "5/6": "83.333333%",
      full: "100%",
      screen: "100vh",
      min: "min-content",
      max: "max-content",
      fit: "fit-content",
    }),
    width: (theme) => ({
      auto: "auto",
      ...theme("spacing"),
      "1/2": "50%",
      "1/3": "33.333333%",
      "2/3": "66.666667%",
      "1/4": "25%",
      "2/4": "50%",
      "3/4": "75%",
      "1/5": "20%",
      "2/5": "40%",
      "3/5": "60%",
      "4/5": "80%",
      "1/6": "16.666667%",
      "2/6": "33.333333%",
      "3/6": "50%",
      "4/6": "66.666667%",
      "5/6": "83.333333%",
      "1/12": "8.333333%",
      "2/12": "16.666667%",
      "3/12": "25%",
      "4/12": "33.333333%",
      "5/12": "41.666667%",
      "6/12": "50%",
      "7/12": "58.333333%",
      "8/12": "66.666667%",
      "9/12": "75%",
      "10/12": "83.333333%",
      "11/12": "91.666667%",
      full: "100%",
      screen: "100vw",
      min: "min-content",
      max: "max-content",
      fit: "fit-content",
    }),
    // Cấu hình lại font-size để phù hợp với thiết lập font-size: 62.5% (1rem = 10px)
    fontSize: {
      xs: "1.2rem", // 12px
      sm: "1.4rem", // 14px
      base: "1.6rem", // 16px
      lg: "1.8rem", // 18px
      xl: "2rem", // 20px
      "2xl": "2.4rem", // 24px
      "3xl": "3rem", // 30px
      "4xl": "3.6rem", // 36px
      "5xl": "4.8rem", // 48px
      "6xl": "6rem", // 60px
      "7xl": "7.2rem", // 72px
      "8xl": "9.6rem", // 96px
      "9xl": "12.8rem", // 128px
    },
    // Cấu hình lại spacing để phù hợp với thiết lập font-size: 62.5% (1rem = 10px)
    spacing: {
      px: "1px",
      0: "0",
      0.5: "0.2rem", // 2px
      1: "0.4rem", // 4px
      1.5: "0.6rem", // 6px
      2: "0.8rem", // 8px
      2.5: "1rem", // 10px
      3: "1.2rem", // 12px
      3.5: "1.4rem", // 14px
      4: "1.6rem", // 16px
      5: "2rem", // 20px
      6: "2.4rem", // 24px
      7: "2.8rem", // 28px
      8: "3.2rem", // 32px
      9: "3.6rem", // 36px
      10: "4rem", // 40px
      11: "4.4rem", // 44px
      12: "4.8rem", // 48px
      14: "5.6rem", // 56px
      16: "6.4rem", // 64px
      20: "8rem", // 80px
      24: "9.6rem", // 96px
      28: "11.2rem", // 112px
      32: "12.8rem", // 128px
      36: "14.4rem", // 144px
      40: "16rem", // 160px
      44: "17.6rem", // 176px
      48: "19.2rem", // 192px
      52: "20.8rem", // 208px
      56: "22.4rem", // 224px
      60: "24rem", // 240px
      64: "25.6rem", // 256px
      72: "28.8rem", // 288px
      80: "32rem", // 320px
      96: "38.4rem", // 384px
    },
    // Cấu hình lại line-height để phù hợp với thiết lập font-size: 62.5% (1rem = 10px)
    lineHeight: {
      none: "1",
      tight: "1.25",
      snug: "1.375",
      normal: "1.5",
      relaxed: "1.625",
      loose: "2",
      3: "1.2rem", // 12px
      4: "1.6rem", // 16px
      5: "2rem", // 20px
      6: "2.4rem", // 24px
      7: "2.8rem", // 28px
      8: "3.2rem", // 32px
      9: "3.6rem", // 36px
      10: "4rem", // 40px
    },
    // Cấu hình lại border-radius để phù hợp với thiết lập font-size: 62.5% (1rem = 10px)
    borderRadius: {
      none: "0",
      sm: "0.2rem", // 2px
      DEFAULT: "0.4rem", // 4px
      md: "0.6rem", // 6px
      lg: "0.8rem", // 8px
      xl: "1.2rem", // 12px
      "2xl": "1.6rem", // 16px
      "3xl": "2.4rem", // 24px
      full: "9999px",
    },
    // Mở rộng theme mặc định (nếu cần)
    extend: {
      // Các giá trị tùy chỉnh khác có thể thêm ở đây
      maxWidth: (theme) => ({
        ...theme("spacing"),
        none: "none",
        xs: "32rem",
        sm: "48rem",
        md: "64rem",
        lg: "80rem",
        xl: "96rem",
        "2xl": "112rem",
        "3xl": "128rem",
        "4xl": "144rem",
        "5xl": "160rem",
        "6xl": "180rem",
        "7xl": "200rem",
        full: "100%",
        min: "min-content",
        max: "max-content",
        prose: "65ch",
        "screen-sm": "640px",
        "screen-md": "768px",
        "screen-lg": "1024px",
        "screen-xl": "1280px",
        "screen-2xl": "1536px",
      }),
      minWidth: (theme) => ({
        ...theme("spacing"),
        full: "100%",
        min: "min-content",
        max: "max-content",
        0: "0px",
      }),
      minHeight: (theme) => ({
        ...theme("spacing"),
        full: "100%",
        min: "min-content",
        max: "max-content",
        0: "0px",
        screen: "100vh",
      }),
      maxHeight: (theme) => ({
        ...theme("spacing"),
        full: "100%",
        screen: "100vh",
        min: "min-content",
        max: "max-content",
      }),
      padding: (theme) => theme("spacing"),
      margin: (theme) => ({
        auto: "auto",
        ...theme("spacing"),
      }),
      gap: (theme) => theme("spacing"),
    },
  },
  corePlugins: {
    preflight: true,
  },
  plugins: [
    function ({ addBase }) {
      addBase({
        html: { fontSize: "62.5%" },
      });
    },
  ],
  // Đảm bảo rằng tất cả các CSS sẽ sử dụng đơn vị rem với cấu hình font-size 62.5%
  corePlugins: {
    preflight: true,
  },
};
