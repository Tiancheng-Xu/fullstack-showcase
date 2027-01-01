import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { awsReinvent2026Status, ConferenceEventStatus } from "../conference-event-status";
import { conferenceEntries } from "../sharing-data";
import { AiConferenceContent, SharingIndexContent } from "../sharing-index-content";

describe("AWS re:Invent event status", () => {
  it("renders the ended status, unchanged dates and current review date during SSR", () => {
    const html = renderToStaticMarkup(<ConferenceEventStatus />);
    for (const text of ["AWS re:Invent 2026", "已结束", "2026-11-30", "2026-12-04", "2026-12-05"]) expect(html).toContain(text);
    expect(html).not.toContain("进行中");
    expect(awsReinvent2026Status.notesReady).toBe(false);
    expect(awsReinvent2026Status.replaySummariesCreated).toBe(0);
  });

  it("retains the no-new-body and no-replay boundary with two official sources", () => {
    render(<ConferenceEventStatus />);
    expect(screen.getByText(/暂无新增演讲正文；未整理会议回放/)).toBeVisible();
    expect(screen.getByRole("link", { name: "官方 FAQ" })).toHaveAttribute("href", "https://aws.amazon.com/events/reinvent/faqs/");
    expect(screen.getByRole("link", { name: "大会主页" })).toHaveAttribute("href", "https://aws.amazon.com/events/reinvent/");
    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("avoids a duplicate auto-margin meta block and inherited card paragraph spacing", () => {
    const { container } = render(<ConferenceEventStatus />);
    expect(container.querySelector(".sharing-card-meta,p")).toBeNull();
    expect(container.querySelector(".conference-event-status")).not.toBeNull();
  });

  it("updates only the existing module without adding historical briefs or article totals", async () => {
    const root = createRootRoute({ component: Outlet });
    const route = createRoute({ getParentRoute: () => root, path: "/sharing", component: SharingIndexContent });
    const router = createRouter({ routeTree: root.addChildren([route]), history: createMemoryHistory({ initialEntries: ["/sharing"] }) });
    const { container } = render(<RouterProvider router={router} />);
    await screen.findByRole("heading", { name: "AI 前瞻会议", level: 2 });
    const card = screen.getByRole("heading", { name: "AI 前瞻会议", level: 2 }).closest("article");
    expect(card).toHaveTextContent("已结束");
    expect(card).toHaveTextContent(`${conferenceEntries.length} 篇会议总结`);
    expect(card?.querySelectorAll(".sharing-card-meta")).toHaveLength(1);
    expect(container.querySelectorAll('[data-conference-event="aws-reinvent-2026"]')).toHaveLength(1);
    expect(card?.textContent).not.toMatch(/BIZ218|BIZ323|BIZ404/);
  });

  it("leaves the conference archive and existing article entries unchanged", () => {
    const { container } = render(<AiConferenceContent />);
    expect(container.querySelector("[data-conference-event]")).toBeNull();
    expect(container.querySelectorAll("article.conference-item")).toHaveLength(conferenceEntries.length);
    expect(conferenceEntries.some((entry) => /AWS re:Invent 2026/.test(entry.event))).toBe(false);
  });
});
