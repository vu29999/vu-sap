import { useLayoutEffect, useRef } from "react";

interface ClickOutsideOptions {
    ignoreRef?: HTMLElement | null;
}

/**
 * Detect clicks outside of an element and run a callback.
 * Tự động bỏ qua click đầu tiên sau khi popup vừa mở.
 */
export function useClickOutside(
    ref: React.RefObject<HTMLElement | null>,
    callback: () => void,
    options?: ClickOutsideOptions
) {
    const justOpened = useRef(true);

    useLayoutEffect(() => {
        const handleClick = (event: MouseEvent | TouchEvent) => {
            const target = event.target as Node;

            // 🧩 Bỏ qua click đầu tiên (ngay sau khi popup vừa mount)
            if (justOpened.current) {
                justOpened.current = false;
                return;
            }

            if (
                ref.current?.contains(target) ||
                options?.ignoreRef?.contains?.(target)
            )
                return;

            callback();
        };

        document.addEventListener("mousedown", handleClick);
        document.addEventListener("touchstart", handleClick);
        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("touchstart", handleClick);
        };
    }, [ref, callback, options?.ignoreRef]);

    // Reset flag mỗi khi popup mở lại
    useLayoutEffect(() => {
        justOpened.current = true;
    }, [options?.ignoreRef]);
}
