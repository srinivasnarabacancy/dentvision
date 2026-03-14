import { ModulePlaceholder } from "@/components/feedback/module-placeholder";
import { moduleBlueprints } from "@/lib/config/modules";

const module = moduleBlueprints["lab-orders"];

export default function LabOrdersPage() {
  return (
    <ModulePlaceholder
      title={module.title}
      description={module.description}
      highlights={module.highlights}
    />
  );
}
