import { PageHeader } from "./PageHeader";
import { Card } from "@/components/ui/card";
import { Inbox, Activity, Users, Clock, BookOpen } from "lucide-react";

function StubPage({ title, subtitle, icon: Icon, note }: {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  note: string;
}) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card className="p-16 text-center border-dashed">
        <Icon className="h-12 w-12 mx-auto mb-4 text-muted-foreground/40" strokeWidth={1.5} />
        <h3 className="font-display text-xl font-medium mb-2">Vue en cours de migration</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">{note}</p>
      </Card>
    </>
  );
}

export function ReviewPage() {
  return <StubPage
    title="Validation"
    subtitle="Contrôle et publication des images déposées."
    icon={Inbox}
    note="Le circuit de validation (approuver, rejeter, demander correction) sera porté prochainement. Le filigrane officiel apposé au moment de la validation sera conservé."
  />;
}

export function ActivitiesPage() {
  return <StubPage
    title="Activités & missions"
    subtitle="Missions terrain, réunions et événements à documenter."
    icon={Activity}
    note="Le suivi des activités à documenter (créer, lier des photos, statut) sera porté prochainement."
  />;
}

export function AccessPage() {
  return <StubPage
    title="Accréditations"
    subtitle="Gestion des accès et des rôles Photos-Mission."
    icon={Users}
    note="La gestion des utilisateurs (création de compte, attribution de rôle, réinitialisation, désactivation) sera portée prochainement."
  />;
}

export function JournalPage() {
  return <StubPage
    title="Journal d'audit"
    subtitle="Traçabilité des actions : dépôts, validations, téléchargements."
    icon={Clock}
    note="Le journal d'audit institutionnel (filtres, export CSV, auteur nominatif) sera porté prochainement."
  />;
}

export function RulesPage() {
  return <StubPage
    title="Mode de gestion"
    subtitle="Règles d'organisation et d'accréditation à transmettre."
    icon={BookOpen}
    note="La page de gouvernance documentaire (arborescence, règles, charte) sera portée prochainement."
  />;
}
