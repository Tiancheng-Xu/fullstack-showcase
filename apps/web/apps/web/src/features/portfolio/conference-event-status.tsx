// Event status only: do not include this record in conferenceEntries or article totals.
export const awsReinvent2026Status = {
  id: "aws-reinvent-2026",
  title: "AWS re:Invent 2026",
  status: "已结束",
  start: "2026-11-30",
  end: "2026-12-04",
  reviewed: "2026-12-05",
  notesReady: false,
  replaySummariesCreated: 0,
  faq: "https://aws.amazon.com/events/reinvent/faqs/",
  homepage: "https://aws.amazon.com/events/reinvent/",
} as const;

export function ConferenceEventStatus() {
  const event = awsReinvent2026Status;
  return (
    <div className="conference-event-status grid gap-2 py-3 text-sm leading-relaxed text-[#5c6b70]" data-conference-event={event.id}>
      <div><strong>{event.title}</strong> · <span className="conference-status">{event.status}</span>（{event.start} 至 {event.end}）</div>
      <div>暂无新增演讲正文；未整理会议回放。核对 {event.reviewed}。</div>
      <div>证据：AWS 官方 FAQ 与大会主页。<a className="underline underline-offset-4" href={event.faq} rel="noreferrer" target="_blank">官方 FAQ</a> · <a className="underline underline-offset-4" href={event.homepage} rel="noreferrer" target="_blank">大会主页</a></div>
    </div>
  );
}
