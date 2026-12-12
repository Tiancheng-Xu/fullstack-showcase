import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { bestOfReinventAgenda, BestOfReinventAgenda } from "../best-of-reinvent-agenda";
import { conferenceEntries } from "../sharing-data";
import { AiConferenceContent, SharingIndexContent } from "../sharing-index-content";

function containsUnpublishedPhysicalAiBrief(container: HTMLElement) {
  return container.querySelector('[data-conference-official-brief="aws-reinvent-2026-physical-ai"], a[href="https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026/"]') !== null;
}

describe("Best of re:Invent official agenda", () => {
  it("renders the approved name, pending status and online activity date", () => {
    const { container } = render(<BestOfReinventAgenda />);
    expect(screen.getByText("AWS Best of re:Invent 2026")).toBeVisible();
    expect(screen.getByText("官方议程已整理；待召开")).toBeVisible();
    expect(container.querySelector('time[datetime="2026-12-15"]')).toHaveTextContent("2026-12-15");
    expect(container).toHaveTextContent("线上活动");
  });

  it("uses one official source and makes no replay completion claim", () => {
    const { container } = render(<BestOfReinventAgenda />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "https://aws.amazon.com/best-of-reinvent/");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noreferrer");
    expect(container).toHaveTextContent("仅官方议程元数据；未整理演讲正文或处理回放媒体。");
    expect(container.textContent).not.toMatch(/已观看|已转录|已整理回放/);
  });

  it("distinguishes the supplied UTC review date from the client's local date", () => {
    const html = renderToStaticMarkup(<BestOfReinventAgenda />);
    expect(bestOfReinventAgenda.reviewed).toBe("2026-12-08");
    expect(bestOfReinventAgenda.reviewedTimezone).toBe("UTC");
    expect(new Date(bestOfReinventAgenda.reviewedAt).toISOString().slice(0, 10)).toBe(bestOfReinventAgenda.reviewed);
    const day = new Intl.DateTimeFormat("en", { timeZone: bestOfReinventAgenda.clientTimezone, day: "2-digit" }).format(new Date(bestOfReinventAgenda.reviewedAt));
    expect(day).toBe("07");
    expect(html).toContain("2026-12-07");
    expect(html).toContain("AST（UTC 记录");
  });

  it("contains no media or inherited auto-margin meta block", () => {
    const { container } = render(<BestOfReinventAgenda />);
    expect(container.querySelector("img,video,audio,iframe,source,p,.sharing-card-meta")).toBeNull();
  });

  it("distinguishes the old pre-event brief from the newly authorized post-event recap", () => {
    const card = document.createElement("article");
    card.innerHTML = '<a href="https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026/">Physical AI</a>';
    expect(containsUnpublishedPhysicalAiBrief(card)).toBe(true);
    card.innerHTML = '<div data-conference-official-brief="aws-reinvent-2026-physical-ai">Physical AI</div>';
    expect(containsUnpublishedPhysicalAiBrief(card)).toBe(true);
    card.innerHTML = '<a href="https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026-the-recap/">Physical AI recap</a>';
    expect(containsUnpublishedPhysicalAiBrief(card)).toBe(false);
  });

  it("adds one module record without including the previous unpushed batch or new article entries", async () => {
    const root = createRootRoute({ component: Outlet });
    const route = createRoute({ getParentRoute: () => root, path: "/sharing", component: SharingIndexContent });
    const router = createRouter({ routeTree: root.addChildren([route]), history: createMemoryHistory({ initialEntries: ["/sharing"] }) });
    const { container, unmount } = render(<RouterProvider router={router} />);
    await screen.findByRole("heading", { name: "AI 前瞻会议", level: 2 });
    const card = screen.getByRole("heading", { name: "AI 前瞻会议", level: 2 }).closest("article");
    if (!card) throw new Error("Existing conference module missing");
    expect(card).toHaveTextContent(`${conferenceEntries.length} 篇会议总结`);
    expect(container.querySelectorAll('[data-conference-agenda="aws-best-of-reinvent-2026"]')).toHaveLength(1);
    expect(card.querySelector("[data-conference-official-brief]")).toBeNull();
    expect(card.textContent).not.toMatch(/BIZ218|BIZ323|BIZ404/);
    expect(containsUnpublishedPhysicalAiBrief(card)).toBe(false);
    unmount();
    const archive = render(<AiConferenceContent />);
    expect(archive.container.querySelector("[data-conference-agenda]")).toBeNull();
    expect(archive.container.querySelectorAll("article.conference-item")).toHaveLength(conferenceEntries.length);
  });
});
