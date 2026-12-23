import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "@/proxy";

const bot = { headers: { "user-agent": "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" } };

describe("proxy chặn bot ở trang từ", () => {
  it("trả 403 cho bot ở /dictionary và trang từ", async () => {
    for (const path of ["/dictionary", "/dictionary?q=hao", "/dictionary/%E5%A5%BD"]) {
      expect((await proxy(new NextRequest(`https://songhanzi.com${path}`, bot))).status, path).toBe(403);
    }
  });
});
