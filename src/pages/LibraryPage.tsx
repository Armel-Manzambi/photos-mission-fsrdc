import { PageHeader } from "./PageHeader";
import { Card } from "@/components/ui/card";
import { Images } from "lucide-react";

export function LibraryPage() {
  return (
    <>
      <PageHeader
        title="Photothèque"
        subtitle="Images classées par activité, projet, lieu et date."
      />
      <Card className="p-16 text-center border-dashed">
        <Images className="h-12 w-12 mx-auto mb-4 text-muted-foreground/40" strokeWidth={1.5} />
        <h3 className="font-display text-xl font-medium mb-2">Vue en cours de migration</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          La photothèque complète (grille, recherche, filtres, lightbox, upload multiple)
          sera portée dans une prochaine session.
        </p>
      </Card>
    </>
  );
}
