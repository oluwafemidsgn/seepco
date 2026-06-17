"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { INTERVIEWERS } from "@/lib/data";
import { Video, MapPin, Link2, Clock, Check } from "lucide-react";

const DAYS = [
  { day: "Mon", date: "16" },
  { day: "Tue", date: "17" },
  { day: "Wed", date: "18" },
  { day: "Thu", date: "19" },
  { day: "Fri", date: "20" },
];
const TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
// available[dayIndex] = set of available time indices
const AVAILABLE = {
  0: [1, 2, 4],
  1: [0, 3, 5],
  2: [1, 2, 3, 6],
  3: [0, 4, 5],
  4: [2, 3],
};

export default function SchedulePage() {
  const router = useRouter();
  const [slot, setSlot] = useState({ d: 2, t: 2 }); // Wed 11:00
  const [round, setRound] = useState("Round 1");
  const [type, setType] = useState("Video");
  const [selected, setSelected] = useState(["tosin", "kemi"]);

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const chosenDay = DAYS[slot.d];
  const chosenTime = TIMES[slot.t];

  return (
    <AppShell title="Schedule Interview" back="/candidates/adaeze-obi">
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Calendar */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">June 2026 · Week 3</h2>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="inline-block h-3 w-3 rounded bg-ai" /> Available
              <span className="ml-2 inline-block h-3 w-3 rounded bg-brand" /> Selected
            </div>
          </div>

          <div className="mt-5 grid grid-cols-[64px_repeat(5,1fr)] gap-1.5">
            <div />
            {DAYS.map((d) => (
              <div key={d.date} className="pb-2 text-center">
                <p className="text-xs font-medium text-muted">{d.day}</p>
                <p className="font-display text-lg font-semibold text-ink">{d.date}</p>
              </div>
            ))}

            {TIMES.map((time, ti) => (
              <Row key={time}>
                <div className="flex items-start justify-end pr-2 pt-1 text-xs text-muted">
                  {time}
                </div>
                {DAYS.map((d, di) => {
                  const avail = AVAILABLE[di]?.includes(ti);
                  const isSel = slot.d === di && slot.t === ti;
                  return (
                    <button
                      key={d.date + time}
                      disabled={!avail}
                      onClick={() => setSlot({ d: di, t: ti })}
                      className={`h-11 rounded-lg text-xs font-medium transition-colors ${
                        isSel
                          ? "bg-brand text-white"
                          : avail
                          ? "bg-ai text-ai-ink ring-1 ring-inset ring-brand-100 hover:bg-brand-100"
                          : "bg-surface-2/60 text-transparent"
                      }`}
                    >
                      {isSel ? "Selected" : avail ? "Open" : "·"}
                    </button>
                  );
                })}
              </Row>
            ))}
          </div>
        </Card>

        {/* Right panel */}
        <Card className="h-fit p-6">
          <div className="flex items-center gap-3">
            <Avatar name="Adaeze Obi" size={46} />
            <div>
              <p className="font-display font-semibold text-ink">Adaeze Obi</p>
              <p className="text-sm text-muted">Senior Product Designer</p>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted">Interview round</p>
            <div className="flex flex-wrap gap-2">
              {["Round 1", "Round 2", "Panel"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRound(r)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    round === r
                      ? "bg-brand-50 text-brand ring-1 ring-brand/30"
                      : "bg-surface-2 text-muted"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted">Interview type</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { k: "Video", icon: Video },
                { k: "In-person", icon: MapPin },
              ].map(({ k, icon: Icon }) => (
                <button
                  key={k}
                  onClick={() => setType(k)}
                  className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-colors ${
                    type === k ? "bg-brand-50 text-brand ring-1 ring-brand/30" : "bg-surface-2 text-muted"
                  }`}
                >
                  <Icon size={16} /> {k}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted">Interviewers</p>
            <div className="space-y-2">
              {INTERVIEWERS.map((iv) => {
                const on = selected.includes(iv.id);
                return (
                  <button
                    key={iv.id}
                    onClick={() => toggle(iv.id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors ${
                      on ? "bg-brand-50 ring-1 ring-brand/30" : "bg-surface-2"
                    }`}
                  >
                    <Avatar name={iv.name} size={32} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{iv.name}</p>
                      <p className="truncate text-xs text-muted">{iv.role}</p>
                    </div>
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full ${
                        on ? "bg-brand text-white" : "ring-1 ring-line"
                      }`}
                    >
                      {on && <Check size={13} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Confirmation row */}
          <div className="mt-5 rounded-2xl bg-surface-2 p-4 text-sm">
            <Conf icon={Clock} label="When">
              {chosenDay.day} Jun {chosenDay.date}, {chosenTime} · {round}
            </Conf>
            <Conf icon={type === "Video" ? Video : MapPin} label="Type">
              {type} interview
            </Conf>
            <Conf icon={Link2} label="Link">
              <span className="text-brand">meet.talenta.io/adaeze-7f3</span>
            </Conf>
          </div>

          <Button onClick={() => router.push("/evaluate")} full size="lg" className="mt-4">
            Send Invite
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}

function Row({ children }) {
  return <div className="contents">{children}</div>;
}

function Conf({ icon: Icon, label, children }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line/70 py-2 last:border-0">
      <Icon size={15} className="shrink-0 text-slate-400" />
      <span className="w-12 text-xs text-muted">{label}</span>
      <span className="font-medium text-ink">{children}</span>
    </div>
  );
}
