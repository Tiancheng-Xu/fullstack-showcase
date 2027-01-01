export const reinventOfficialRecaps = [
  {
    id: "aws-reinvent-2026-ai-news-recap",
    title: "AWS re:Invent 2026: AI innovations, AWS news and launches",
    boundary: "官方综合会后回顾，非单场 Transcript。",
    source: "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates",
  },
  {
    id: "aws-reinvent-2026-physical-ai-recap",
    title: "Physical AI at AWS re:Invent 2026: the recap",
    boundary: "官方 Physical AI 会后回顾，非 Transcript；未处理回放。",
    source: "https://aws.amazon.com/blogs/physical-ai/physical-ai-at-aws-reinvent-2026-the-recap/",
  },
] as const;

export const reinventRecapReviewDates = {
  utc: "2026-12-09",
  client: "2026-12-08",
  clientTimezone: "America/Puerto_Rico",
} as const;

export function ReinventOfficialRecaps() {
  return (
    <div className="mt-3 grid gap-3 border-t border-[#b9c5c4] py-3 text-sm leading-relaxed text-[#5c6b70]" data-conference-recaps="aws-reinvent-2026">
      <ul className="grid gap-3">
        {reinventOfficialRecaps.map((recap) => (
          <li className="grid gap-1" key={recap.id} data-official-recap={recap.id}>
            <strong>{recap.title}</strong>
            <div className="conference-status">官方摘要已整理</div>
            <div>{recap.boundary}</div>
            <a className="underline underline-offset-4" href={recap.source} rel="noreferrer" target="_blank" aria-label={`${recap.title}：官方来源`}>查看官方回顾 ↗</a>
          </li>
        ))}
      </ul>
      <div>核对 <time dateTime={reinventRecapReviewDates.client}>{reinventRecapReviewDates.client}</time> AST（UTC 记录 <time dateTime={reinventRecapReviewDates.utc}>{reinventRecapReviewDates.utc}</time>）</div>
    </div>
  );
}
