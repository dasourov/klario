import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Deadline in 9 days",
    body: "Residence Permit — submit your enrolment certificate.",
    documentId: "doc-residence-permit",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "n2",
    title: "New document analysed",
    body: "Techniker Krankenkasse letter is ready to read in English.",
    documentId: "doc-health-insurance",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "n3",
    title: "Action completed",
    body: "Enrolment certificate downloaded.",
    documentId: "doc-university",
    time: "3 days ago",
    unread: false,
  },
];

export function NotificationPanel() {
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Notifications, ${unread} unread`}>
          <span className="relative">
            <Bell aria-hidden className="size-4.5" />
            {unread > 0 ? (
              <span
                aria-hidden
                className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-destructive"
              />
            ) : null}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-84 rounded-md p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="font-serif text-base text-ink">Notifications</p>
          <span className="text-xs text-muted-foreground">{unread} unread</span>
        </div>
        <ul className="divide-y divide-border">
          {NOTIFICATIONS.map((n) => (
            <li key={n.id}>
              <Link
                to="/documents/$documentId"
                params={{ documentId: n.documentId }}
                className="block px-4 py-3 transition-colors hover:bg-surface"
              >
                <div className="flex items-start gap-2">
                  {n.unread ? (
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                  ) : (
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-ink">{n.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                    <p className="mt-1 text-xs text-ink-soft">{n.time}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
