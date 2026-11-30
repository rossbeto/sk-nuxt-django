import {describe, expect, it} from "vitest";
import {csrfHeaders, csrfToken, progressLabel} from "../app/composables/csrf";

describe("csrf", () => {
  it("reads the csrftoken cookie", () => {
    expect(csrfToken("sessionid=a; csrftoken=abc%3D; x=1")).toBe("abc=");
    expect(csrfToken("sessionid=a")).toBeUndefined();
  });

  it("sends the header on unsafe methods only", () => {
    expect(csrfHeaders("post", "csrftoken=t")).toEqual({"X-CSRFToken": "t"});
    expect(csrfHeaders("GET", "csrftoken=t")).toEqual({});
    expect(csrfHeaders("POST", "")).toEqual({});
  });
});

describe("progressLabel", () => {
  it("clamps and rounds", () => {
    expect(progressLabel({progress: 49.6, status: "running"})).toBe("running 50%");
    expect(progressLabel({progress: 140, status: "succeeded"})).toBe("succeeded 100%");
  });
});
