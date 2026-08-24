import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  User,
  Languages,
  Bell,
  ShieldCheck,
  Lock,
  Sparkles,
  Archive,
  Download,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/klario/PageHeader";
import { ConfirmationDialog } from "@/components/klario/ConfirmationDialog";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Klario" },
      {
        name: "description",
        content:
          "Manage your account, language, notifications and exactly what Klario is allowed to process.",
      },
      { property: "og:title", content: "Settings — Klario" },
      {
        property: "og:description",
        content: "Account, privacy, security, AI preferences and data retention.",
      },
    ],
  }),
  component: SettingsPage,
});

const PROTECTIONS = [
  { id: "names", label: "Protect names" },
  { id: "addresses", label: "Protect addresses" },
  { id: "ids", label: "Protect identification numbers" },
  { id: "finance", label: "Protect financial information" },
  { id: "contact", label: "Protect contact information" },
];

function Section({
  id,
  icon: Icon,
  title,
  description,
  children,
}: {
  id: string;
  icon: typeof User;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border border-border bg-card shadow-card">
      <header className="border-b border-border px-6 py-4">
        <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
          <Icon aria-hidden className="size-4.5 text-primary" />
          {title}
        </h2>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </header>
      <div className="space-y-6 p-6">{children}</div>
    </section>
  );
}

function ToggleRow({
  label,
  description,
  defaultChecked = true,
}: {
  label: string;
  description?: string;
  defaultChecked?: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm text-ink">{label}</p>
        {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      <Switch checked={checked} onCheckedChange={setChecked} aria-label={label} />
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Your account"
        title="Settings"
        description="Control your account, your privacy and what Klario is allowed to process."
      />

      <div className="space-y-6">
        <Section id="account" icon={User} title="Account">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue="Amara Okafor" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="amara@tum.de" />
            </div>
          </div>
          <Button onClick={() => toast.success("Account details saved")}>Save changes</Button>
        </Section>

        <Section id="language" icon={Languages} title="Language">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="app-language">Interface language</Label>
              <Select defaultValue="en">
                <SelectTrigger id="app-language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="translation-language">Translate documents into</Label>
              <Select defaultValue="en">
                <SelectTrigger id="translation-language">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="tr">Turkish</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Section>

        <Section id="notifications" icon={Bell} title="Notifications">
          <ToggleRow label="Deadline reminders" description="7, 3 and 1 day before a deadline." />
          <ToggleRow label="New document analysed" />
          <ToggleRow label="Weekly summary email" defaultChecked={false} />
        </Section>

        <Section
          id="privacy"
          icon={ShieldCheck}
          title="Privacy"
          description="Manage what Klario is allowed to process."
        >
          <div className="border border-primary/25 bg-primary/5 p-5">
            <p className="font-serif text-lg text-primary">Your documents belong to you.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Sensitive information is protected before AI processing. Klario masks personal details
              locally, and you decide which categories are hidden.
            </p>
          </div>
          <div className="space-y-5">
            {PROTECTIONS.map((p) => (
              <ToggleRow key={p.id} label={p.label} />
            ))}
          </div>
        </Section>

        <Section id="security" icon={Lock} title="Security">
          <ToggleRow label="Two-factor authentication" defaultChecked={false} />
          <ToggleRow label="Require re-authentication to reveal protected fields" />
          <Button variant="outline" onClick={() => toast.success("Password reset email sent")}>
            Change password
          </Button>
        </Section>

        <Section id="ai" icon={Sparkles} title="AI preferences">
          <ToggleRow label="Automatic translation on upload" />
          <ToggleRow label="Automatic action extraction" />
          <ToggleRow label="Use my documents to answer assistant questions" />
          <ToggleRow label="Allow anonymised quality review" defaultChecked={false} />
        </Section>

        <Section id="retention" icon={Archive} title="Data retention">
          <div className="space-y-2">
            <Label htmlFor="retention">Keep documents for</Label>
            <Select defaultValue="forever">
              <SelectTrigger id="retention" className="sm:w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1y">1 year</SelectItem>
                <SelectItem value="3y">3 years</SelectItem>
                <SelectItem value="forever">Until I delete them</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Section>

        <Section id="data" icon={Download} title="Export data">
          <p className="text-sm text-muted-foreground">
            Download every document, translation and explanation as a single archive.
          </p>
          <Button variant="outline" onClick={() => toast.success("Export requested")}>
            Request export
          </Button>
        </Section>

        <Section id="delete" icon={Trash2} title="Delete account">
          <p className="text-sm text-muted-foreground">
            This permanently removes your documents, translations and deadlines.
          </p>
          <ConfirmationDialog
            trigger={<Button variant="destructive">Delete account</Button>}
            title="Delete your Klario account?"
            description="All documents, translations and extracted deadlines will be permanently deleted. This cannot be undone."
            confirmLabel="Delete permanently"
            destructive
            onConfirm={() => toast.success("Account deletion scheduled")}
          />
        </Section>
      </div>
    </div>
  );
}
