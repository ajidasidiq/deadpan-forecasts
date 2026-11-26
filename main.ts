// Deadpan Forecasts for Cities That Do Not Exist — make.fun entry.
//
// Writes one single-line weather forecast (at most 160 characters) for
// the invented city of Marnwick to /output/entry.txt. The line is a
// straight-faced broadcast read: a plausible city, a concrete rainfall
// figure, a gust speed, and one umbrella that has clearly had a worse
// day than its owner.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Good evening from Marnwick, where tomorrow brings 12 millimetres of rain, 40-kilometre gusts, and one umbrella last seen three streets from its owner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
