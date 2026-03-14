const settingsSections = [
  "Practice profile and branding",
  "Multi-location configuration",
  "User roles, permissions, and security policies",
  "Notifications, integrations, and audit settings"
];

export default function SettingsPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-border bg-card p-8 shadow-ambient">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Workspace settings
        </p>
        <h2 className="mt-3 font-serif text-4xl font-semibold text-card-foreground">
          Operational controls and practice configuration
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          This route is reserved for tenant settings, location configuration, integrations,
          notification preferences, and role-aware security management.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {settingsSections.map((section) => (
          <article key={section} className="rounded-[1.5rem] border border-border bg-card p-6">
            <p className="text-base font-semibold text-card-foreground">{section}</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Planned for the settings feature layer, secure route handlers, and Supabase-backed
              tenant configuration.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
