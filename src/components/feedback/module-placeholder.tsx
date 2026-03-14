import { appConfig } from "@/lib/config/app";

type ModulePlaceholderProps = {
  title: string;
  description: string;
  highlights: string[];
};

export function ModulePlaceholder({
  title,
  description,
  highlights
}: ModulePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-border bg-card p-8 shadow-ambient">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Module Blueprint
        </p>
        <h2 className="mt-3 font-serif text-4xl font-semibold text-card-foreground">{title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{description}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {highlights.map((highlight) => (
          <article key={highlight} className="rounded-[1.5rem] border border-border bg-card p-6">
            <p className="text-sm font-semibold text-card-foreground">{highlight}</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Reserved for production implementation inside the feature layer, route handlers, and
              Supabase resources defined in the {appConfig.name} architecture.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
