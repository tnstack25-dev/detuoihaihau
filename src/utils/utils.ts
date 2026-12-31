export const getIdFromSlug = (slug: string) => {
  if (!slug) return ''

  const getId = slug?.split('.html')[0]?.split('-') ?? []
  return getId[getId.length - 1]
}


export const formatDateToVietnamese = (dateInput: string | Date): string => {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;

  return date.toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    // hour: "2-digit",
    // minute: "2-digit",
    // second: "2-digit",
  });
}

export const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }


export const estimateReadingTime = (content: string, wordsPerMinute = 200): string => {
  const wordCount = content.trim().split(/\s+/).filter(word => word !== "").length
  const totalMinutes = wordCount / wordsPerMinute;
  const minutes = Math.floor(totalMinutes);
  const seconds = Math.round((totalMinutes - minutes) * 60);

  if (minutes === 0) {
    return `${seconds} giây đọc`;
  }

  return `${minutes} phút${seconds > 0 ? ` ${seconds} giây` : ""} đọc`;
}


// export const randomNumber = (min = 50, max = 500) => {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }