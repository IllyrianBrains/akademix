import { describe, expect, it } from "vitest";
import trainings, { costLabels, formatLabels, topics } from "../src/data/trainings";

describe("trainings data", () => {
  it("has unique ids", () => {
    const ids = trainings.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has a walkthrough of at least three steps for every resource", () => {
    for (const item of trainings) {
      expect(item.walkthrough.length, item.id).toBeGreaterThanOrEqual(3);
      for (const step of item.walkthrough) expect(step.trim(), item.id).not.toBe("");
    }
  });

  it("links only over https", () => {
    for (const item of trainings) {
      expect(new URL(item.url).protocol, item.id).toBe("https:");
    }
  });

  it("uses known topics, formats and costs, and every topic has items", () => {
    const topicIds = new Set(topics.map((topic) => topic.id));
    for (const item of trainings) {
      expect(topicIds.has(item.topic), item.id).toBe(true);
      expect(formatLabels[item.format], item.id).toBeTruthy();
      expect(costLabels[item.cost], item.id).toBeTruthy();
    }
    for (const topic of topics) {
      expect(trainings.some((item) => item.topic === topic.id), topic.id).toBe(true);
    }
  });
});
