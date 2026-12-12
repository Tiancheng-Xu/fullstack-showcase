import { createMemoryHistory, createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { reinventOfficialRecaps, ReinventOfficialRecaps } from "../reinvent-official-recaps";
import { conferenceEntries } from "../sharing-data";
import { AiConferenceContent, SharingIndexContent } from "../sharing-index-content";

describe("AWS official post-event recap metadata", () => {
  it("renders exactly the two approved titles and distinct official sources", () => {
    const { container } = render(<ReinventOfficialRecaps />);
    const titles = [
      "AWS re:Invent 2026: AI innovations, AWS news and launches",
      "Physical AI at AWS re:Invent 2026: the recap",
    ];
    for (const title of titles) expect(screen.getByText(title)).toBeVisible();
    expect(screen.getAllByText("官方摘要已整理")).toHaveLength(2);
    expect(container.querySelectorAll("[data-official-recap]")).toHaveLength(2);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates",
      "https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026-the-recap/",
    ]);
    expect(new Set(reinventOfficialRecaps.map((recap) => recap.id)).size).toBe(2);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
  });

  it("retains both post-event boundaries and the requested UTC review date in SSR", () => {
    const html = renderToStaticMarkup(<ReinventOfficialRecaps />);
    expect(html).toContain("官方综合会后回顾，非单场 Transcript。");
    expect(html).toContain("官方 Physical AI 会后回顾，非 Transcript；未处理回放。");
    expect(html).toContain("2026-12-09");
    expect(html).toContain("2026-12-08");
    expect(html).toContain("AST（UTC 记录");
  });

  it("introduces no media, article-detail links or inherited auto-margin meta block", () => {
    const { container } = render(<ReinventOfficialRecaps />);
    expect(container.querySelector("img,video,audio,iframe,source,p,.sharing-card-meta")).toBeNull();
    expect(container.innerHTML).not.toContain("/ai-conference-notes/");
    expect(container.textContent).not.toMatch(/BIZ218|BIZ323|BIZ404|待召开/);
  });

  it("adds the batch once to the existing module without repeating unpushed history or article counts", async () => {
    const root = createRootRoute({ component: Outlet });
    const route = createRoute({ getParentRoute: () => root, path: "/sharing", component: SharingIndexContent });
    const router = createRouter({ routeTree: root.addChildren([route]), history: createMemoryHistory({ initialEntries: ["/sharing"] }) });
    const { container } = render(<RouterProvider router={router} />);
    await screen.findByRole("heading", { name: "AI 前瞻会议", level: 2 });
    const card = screen.getByRole("heading", { name: "AI 前瞻会议", level: 2 }).closest("article");
    if (!card) throw new Error("Existing conference module missing");
    expect(card).toHaveTextContent(`${conferenceEntries.length} 篇会议总结`);
    expect(container.querySelectorAll('[data-conference-recaps="aws-reinvent-2026"]')).toHaveLength(1);
    expect(card.querySelectorAll("[data-official-recap]")).toHaveLength(2);
    expect(card.querySelectorAll("[data-conference-agenda]")).toHaveLength(1);
    expect(card.querySelector("[data-conference-official-brief]")).toBeNull();
  });

  it("does not change the conference archive or fabricate summary-detail entries", () => {
    const { container } = render(<AiConferenceContent />);
    expect(container.querySelector("[data-conference-recaps]")).toBeNull();
    expect(container.querySelectorAll("article.conference-item")).toHaveLength(conferenceEntries.length);
    for (const recap of reinventOfficialRecaps) expect(conferenceEntries.some((entry) => entry.title === recap.title)).toBe(false);
  });
});
