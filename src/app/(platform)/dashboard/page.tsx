const statCards = [
  { label: "Today’s appointments", value: "42", detail: "+8% from last Saturday" },
  { label: "Projected production", value: "$18.4K", detail: "Across 3 locations" },
  { label: "Pending insurance claims", value: "16", detail: "4 need follow-up" },
  { label: "Unread alerts", value: "7", detail: "Inventory, waitlist, and billing" }
];

const scheduleCards = [
  { time: "09:00 AM", patient: "Emma Foster", procedure: "Implant consult", chair: "Operatory 2" },
  { time: "10:30 AM", patient: "James Carter", procedure: "Root canal follow-up", chair: "Operatory 4" },
  { time: "01:15 PM", patient: "Sophia Nguyen", procedure: "Pediatric cleaning", chair: "Operatory 1" }
];

const alerts = [
  "Two same-day cancellations can be offered to the waitlist automatically.",
  "Composite resin stock dropped below reorder level at Chicago Loop.",
  "Three invoices passed the 30-day aging threshold."
];

export default function DashboardPage() {
  return (
    <section className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <article key={card.label} className="rounded-[1.75rem] border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-4 text-3xl font-semibold text-card-foreground">{card.value}</p>
            <p className="mt-2 text-sm text-primary">{card.detail}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[2rem] border border-border bg-card p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Daily schedule
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-card-foreground">
                Chairside operations at a glance
              </h2>
            </div>
            <div className="rounded-full border border-border bg-background px-4 py-2 text-sm text-muted-foreground">
              Realtime-ready
            </div>
          </div>

          <div className="mt-8 grid gap-4">
            {scheduleCards.map((item) => (
              <article
                key={`${item.time}-${item.patient}`}
                className="rounded-[1.5rem] border border-border bg-background p-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.time}</p>
                    <h3 className="mt-1 text-xl font-semibold text-foreground">{item.patient}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.procedure}</p>
                  </div>
                  <div className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                    {item.chair}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-border bg-slate-950 p-8 text-slate-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">
            Alerts and notifications
          </p>
          <h2 className="mt-3 text-3xl font-semibold">Action queue for the front desk</h2>
          <div className="mt-8 grid gap-4">
            {alerts.map((alert) => (
              <article key={alert} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm leading-7 text-slate-200">{alert}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
