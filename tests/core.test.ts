import { expect, test } from "bun:test";
import { dashboardMetrics, weightedValue } from "../src/lib/metrics";
import { isEntitled, planAtLeast } from "../src/lib/plans";
import type { Opportunity } from "../src/types";

const DAY = 86_400_000;
const bid = (status: Opportunity["status"], value: number, probability = 50, inDays = 10) =>
  ({ status, value, probability, deadline: new Date(Date.now() + inDays * DAY) }) as Opportunity;

test("only a running subscription unlocks paid features", () => {
  expect(["active", "trialing", "past_due"].every(isEntitled)).toBe(true);
  expect(["canceled", "unpaid", "", null, undefined].some(isEntitled)).toBe(false);
});

test("a plan includes the ones below it, and an unknown plan includes nothing", () => {
  expect(planAtLeast("enterprise", "professional")).toBe(true);
  expect(planAtLeast("starter", "professional")).toBe(false);
  expect(planAtLeast("gold", "starter")).toBe(false);
});

test("the dashboard counts open bids only, and the win rate decided ones only", () => {
  const m = dashboardMetrics([
    bid("qualified", 100),
    bid("submitted", 200, 50, 45),
    bid("won", 1000),
    bid("lost", 500),
    bid("lost", 1),
  ]);
  expect(m.pipelineValue).toBe(300);
  expect(m.activeOpportunities).toBe(2);
  expect(m.upcomingDeadlines).toBe(1);
  expect(m.revenueWon).toBe(1000);
  expect(m.winRate).toBeCloseTo(33.3, 1);
  expect(dashboardMetrics([]).winRate).toBe(0);
  expect(weightedValue([bid("qualified", 200, 25)])).toBe(50);
});
