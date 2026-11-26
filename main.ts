import * as fs from "fs";

const line =
  "In Snoozeville, expect 6 a.m. drizzle and a 9 a.m. rainbow — the bus is late again, but today the driver brought donuts.";

if (line.length > 140) {
  throw new Error("forecast line exceeds the 140-character gate: " + line.length);
}

fs.writeFileSync("/output/entry.txt", line.trim() + "\n");
fs.chmodSync("/output/entry.txt", 0o644);
