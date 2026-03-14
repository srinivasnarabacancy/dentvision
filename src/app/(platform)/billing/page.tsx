import { ModulePlaceholder } from "@/components/feedback/module-placeholder";
import { moduleBlueprints } from "@/lib/config/modules";

const module = moduleBlueprints.billing;

export default function BillingPage() {
  return (
    <ModulePlaceholder
      title={module.title}
      description={module.description}
      highlights={module.highlights}
    />
  );
}
