import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval("clear stale ships", { seconds: 30 }, internal.ships.clearStale);

export default crons;
