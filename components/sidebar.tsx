import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Sidebar() {
  return (
    <aside className="w-64 p-4 flex flex-col border-r">
      <h2 className="text-lg font-semibold">Workspace</h2>

      <Separator className="my-4" />

      <Button variant="secondary" className="mb-4">
        Upload Dataset
      </Button>

      <p className="text-xs text-muted-foreground mb-2">DATASETS</p>

      <div className="text-sm text-muted-foreground">No datasets yet</div>
    </aside>
  );
}
