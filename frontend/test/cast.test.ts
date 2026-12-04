import { expect, test } from "bun:test";

import { dashboardView } from "../src/api/cast";

test("the page path gives the dashboard and the view to cast", () => {
  expect(dashboardView("/dashboard-cameras/tv")).toEqual({ dashboard_path: "dashboard-cameras", view_path: "tv" });
});

test("a dashboard without a view casts its first view", () => {
  expect(dashboardView("/lovelace")).toEqual({ dashboard_path: "lovelace", view_path: "0" });
  expect(dashboardView("/lovelace/")).toEqual({ dashboard_path: "lovelace", view_path: "0" });
});

test("a page that is not a dashboard cannot be cast", () => {
  expect(dashboardView("/")).toBeUndefined();
});
