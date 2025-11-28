const STORAGE_KEY = "recentSearches"; // Khóa để lưu dữ liệu trong localStorage dưới tên "recentSearches".

// Lây danh sách tìm kiếm
export function getRecentSearches(): string[] {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Thêm từ khóa mới vào đầu danh sách
export function addRecentSearch(term: string) {
    if (typeof window === "undefined") return;
    const current = getRecentSearches();
    const updated = [term, ...current.filter((t) => t !== term)].slice(0, 5); //loại bỏ trùng lặp bằng filter và  giữ tổi đa 5 từ khóa slice(0, 5)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); // Lưu lại vào localStorage.

    // Trigger custom event
    window.dispatchEvent(new Event("recentSearchUpdated"));
}

export function removeRecentSearch(term: string) {
    if (typeof window === "undefined") return;
    const current = getRecentSearches();
    const updated = current.filter((t) => t !== term);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
