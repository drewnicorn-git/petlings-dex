import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PREPARED_PORTRAITS } from "@/lib/portraits";

describe("prepared portraits", () => {
  it("has a square chibi file for every prepared name", () => {
    const missing = PREPARED_PORTRAITS.filter(
      (id) => !existsSync(path.join(process.cwd(), "public", "creatures", `${id}.jpg`)),
    );
    expect(missing).toEqual([]);
  });
});
