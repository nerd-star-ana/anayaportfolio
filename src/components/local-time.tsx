"use client";

import { useEffect, useState } from "react";

function formatKarachi(date: Date) {
  const timeFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const dateFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const timeParts = timeFmt.formatToParts(date);
  const hour = timeParts.find((p) => p.type === "hour")?.value ?? "";
  const minute = timeParts.find((p) => p.type === "minute")?.value ?? "";
  const dayPeriod = (
    timeParts.find((p) => p.type === "dayPeriod")?.value ?? ""
  ).toLowerCase();

  return `Local time ${hour}:${minute}${dayPeriod} · ${dateFmt.format(date)}`;
}

export default function LocalTime({ className = "" }: { className?: string }) {
  const [text, setText] = useState<string>("Local time — · —");

  useEffect(() => {
    const tick = () => setText(formatKarachi(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/80 px-3.5 py-1.5 text-[0.66rem] font-medium tracking-wide text-muted shadow-sm backdrop-blur ${className}`}
      suppressHydrationWarning
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-mint" />
      </span>
      {text}
    </span>
  );
}
