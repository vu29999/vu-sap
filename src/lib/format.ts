export const formatPrice = (price: number | undefined) => {
  if (price === undefined || price === null) return "00,000,000";
  return price.toLocaleString("ko-KR", {
    useGrouping: true,
  });
};

export const formatDate = (dateString: string | undefined) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date
    .toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(/\./g, "-")
    .replace(/\s+/g, " ");
};

export const formatDateDigi = (dateString: string | undefined) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
};

/**
 * Format a Date object to ISO string format: YYYY-MM-DDThh:mm:ss.sss
 * @param date The Date object to format
 * @returns A formatted ISO string
 */
export function formatDateToISO(date: Date | null): string {
  if (!date) return "";
  return date.toISOString(); // This returns format like: 2025-04-07T00:00:00.000Z
}

export const formatPhoneNumber = (phoneNumber: string) => {
  if (!phoneNumber) return "";

  const cleaned = phoneNumber.replace(/\D/g, "");

  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(
      7,
      11
    )}`;
  } else if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(
      6,
      10
    )}`;
  }

  return phoneNumber;
};
