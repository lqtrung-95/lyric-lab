// Nhận ra bot theo user agent để `proxy.ts` từ chối trước khi render trang động nặng (`/dictionary`). Bot giả làm trình duyệt thì không bắt được ở đây,
// phải chặn bằng Vercel Firewall. Không có `HeadlessChrome` để e2e Playwright vẫn chạy.

// `(?<!cu)bot`: tránh nhầm điện thoại hãng Cubot.
const CRAWLER = /(?<!cu)bot|crawl|spider|slurp|scrap|meta-externalagent|bytedance|python-|go-http-client|curl\/|wget|axios|node-fetch/i;

/** Không gửi user agent cũng coi là bot (trình duyệt thật luôn gửi). */
export const isCrawler = (userAgent: string | null): boolean => !userAgent || CRAWLER.test(userAgent);
