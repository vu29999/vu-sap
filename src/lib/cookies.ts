import { setCookie, getCookie, deleteCookie, CookieValueTypes } from "cookies-next";

interface CookieSerializeOptions {
    path?: string;
    maxAge?: number;
    expires?: Date;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
    sameSite?: "lax" | "strict" | "none";
}

// Default cookie options
const DEFAULT_COOKIE_OPTIONS: CookieSerializeOptions = {
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 ngày
    sameSite: "lax" as const,
};

/**
 * Set cookie with customizable options
 * @param key - Cookie key
 * @param value - Cookie value
 * @param options - Optional cookie options (will be merged with defaults)
 */
export const setAppCookie = (
    key: string,
    value: string,
    options?: Partial<CookieSerializeOptions>
) => {
    // Merge default options with custom options
    const cookieOptions = {
        ...DEFAULT_COOKIE_OPTIONS,
        ...options,
    };
    
    setCookie(key, value, cookieOptions);
};

/**
 * Get cookie value by key
 * @param key - Cookie key
 * @returns Cookie value or undefined if not found
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getAppCookie = (key: string): any => {
    return getCookie(key)
};

/**
 * Delete cookie by key
 * @param key - Cookie key
 * @param options - Optional cookie options for deletion
 */
export const deleteAppCookie = (
    key: string, 
    options?: Partial<CookieSerializeOptions>
) => {
    // Merge default path with custom options
    const deleteOptions = {
        path: "/",
        ...options,
    };
    
    deleteCookie(key, deleteOptions);
};

/**
 * Set multiple cookies at once
 * @param cookies - Object with key-value pairs of cookies
 * @param options - Optional cookie options (applied to all cookies)
 */
export const setMultipleAppCookies = (
    cookies: Record<string, string>,
    options?: Partial<CookieSerializeOptions>
) => {
    Object.entries(cookies).forEach(([key, value]) => {
        setAppCookie(key, value, options);
    });
};

/**
 * Get multiple cookies by their keys
 * @param keys - Array of cookie keys
 * @returns Object with key-value pairs of found cookies
 */
export const getMultipleAppCookies = (keys: string[]): Record<string, CookieValueTypes | Promise<CookieValueTypes>> => {
    return keys.reduce((acc, key) => {
        acc[key] = getAppCookie(key);
        return acc;
    }, {} as Record<string, CookieValueTypes | Promise<CookieValueTypes>>);
};
