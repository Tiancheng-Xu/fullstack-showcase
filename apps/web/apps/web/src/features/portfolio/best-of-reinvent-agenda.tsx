export const bestOfReinventAgenda = {
  id: "aws-best-of-reinvent-2026",
  title: "AWS Best of re:Invent 2026",
  status: "官方议程已整理；待召开",
  eventDate: "2026-12-15",
  format: "线上",
  source: "https://aws.amazon.com/best-of-reinvent/",
  reviewed: "2026-12-08",
  reviewedTimezone: "UTC",
  reviewedAt: "2026-12-08T00:08:07Z",
  clientReviewed: "2026-12-07",
  clientTimezone: "America/Puerto_Rico",
} as const;

export function BestOfReinventAgenda() {
  const agenda = bestOfReinventAgenda;
  return (
    <div className="mt-3 grid gap-2 border-t border-[#b9c5c4] py-3 text-sm leading-relaxed text-[#5c6b70]" data-conference-agenda={agenda.id}>
      <strong>{agenda.title}</strong>
      <div className="conference-status">{agenda.status}</div>
      <div>{agenda.format}活动 · <time dateTime={agenda.eventDate}>{agenda.eventDate}</time></div>
      <div>仅官方议程元数据；未整理演讲正文或处理回放媒体。</div>
      <div>核对 <time dateTime={agenda.clientReviewed}>{agenda.clientReviewed}</time> AST（UTC 记录 <time dateTime={agenda.reviewed}>{agenda.reviewed}</time>）</div>
      <a className="underline underline-offset-4" href={agenda.source} rel="noreferrer" target="_blank">查看官方议程 ↗</a>
    </div>
  );
}
