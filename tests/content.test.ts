import { describe, expect, it } from "vitest";
import {
  unitCourses,
  unitEvents,
  unitInstructors,
  unitNews,
  unitPrograms,
  unitReports,
} from "../src/data/content";

describe("content lists", () => {
  it("keeps list data empty until entries exist", () => {
    expect(unitCourses).toEqual([]);
    expect(unitPrograms).toEqual([]);
    expect(unitEvents).toEqual([]);
    expect(unitReports).toEqual([]);
    expect(unitNews).toEqual([]);
    expect(unitInstructors).toEqual([]);
  });
});
