import { describe, expect, it } from "vitest";
import { isCrawler } from "./is-crawler";

describe("isCrawler", () => {
  it("nhận bot tìm kiếm, bot AI, thư viện HTTP và yêu cầu không có user agent", () => {
    for (const ua of [
      "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)",
      "Mozilla/5.0 (compatible; Bytespider; spider-feedback@bytedance.com)",
      "meta-externalagent/1.1",
      "python-requests/2.32.0",
      "curl/8.5.0",
      "",
      null,
    ]) expect(isCrawler(ua), String(ua)).toBe(true);
  });
  it("không chặn trình duyệt thật, kể cả điện thoại Cubot và trình duyệt trong app", () => {
    for (const ua of [
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS]",
      "Mozilla/5.0 (Linux; Android 13; CUBOT KingKong) AppleWebKit/537.36 Chrome/141.0 Mobile Safari/537.36",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 HeadlessChrome/141.0 Safari/537.36",
    ]) expect(isCrawler(ua), ua).toBe(false);
  });
});
