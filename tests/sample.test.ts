import { describe, expect, it } from "vitest";
import {
  sampleCourses,
  sampleEvents,
  sampleNews,
  samplePrograms,
  sampleReports,
} from "../src/data/sample";

describe("sample content markers", () => {
  it("marks every course, program, event, report, and news item as sample", () => {
    for (const item of [
      ...sampleCourses,
      ...samplePrograms,
      ...sampleEvents,
      ...sampleReports,
      ...sampleNews,
    ]) {
      expect(item.sample).toBe(true);
    }
  });

  it("keeps sample titles non-empty in all locales", () => {
    for (const course of sampleCourses) {
      for (const locale of ["fa", "en", "ar", "fr", "de"] as const) {
        expect(course.titles[locale].length).toBeGreaterThan(0);
        expect(course.levels[locale].length).toBeGreaterThan(0);
      }
    }
  });
});
