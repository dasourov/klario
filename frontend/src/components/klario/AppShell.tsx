import type { ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Files,
  ListChecks,
  CalendarDays,
  FolderTree,
  MessagesSquare,
  Settings,
  Plus,
  ScanLine,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchBar } from "./SearchBar";
import { NotificationPanel } from "./NotificationPanel";
import { cn } from "@/lib/utils";

type NavItem = { to: NonNullable<LinkProps["to"]>; label: string; icon: LucideIcon };

const NAV: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/documents", label: "Documents", icon: Files },
  { to: "/actions", label: "Action Center", icon: ListChecks },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/categories", label: "Categories", icon: FolderTree },
  { to: "/assistant", label: "AI Assistant", icon: MessagesSquare },
  { to: "/settings", label: "Settings", icon: Settings },
];

const MOBILE_NAV = NAV.filter((n) => ["/", "/documents", "/actions", "/assistant"].includes(n.to));

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="flex size-8 items-center justify-center bg-primary font-serif text-base text-primary-foreground"
      >
        K
      </span>
      <span className="font-serif text-xl tracking-tight text-ink">Klario</span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar — desktop */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="px-6 py-6">
          <Wordmark />
        </div>

        <nav aria-label="Primary" className="flex-1 px-3">
          <ul className="space-y-0.5">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{
                    className: "bg-accent text-accent-foreground font-medium",
                  }}
                  className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-surface-strong hover:text-ink"
                >
                  <item.icon aria-hidden className="size-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-border p-4">
          <Button asChild className="w-full">
            <Link to="/upload">
              <Plus aria-hidden className="size-4" />
              Add document
            </Link>
          </Button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Understand your documents. Know what to do next.
          </p>
        </div>
      </aside>

      <div className="lg:pl-60">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <Wordmark className="lg:hidden" />
            <div className="hidden flex-1 sm:block">
              <SearchBar className="max-w-md" />
            </div>
            <div className="ml-auto flex items-center gap-1">
              <Button asChild size="sm" className="hidden sm:inline-flex lg:hidden">
                <Link to="/upload">
                  <Plus aria-hidden className="size-4" />
                  Add
                </Link>
              </Button>
              <NotificationPanel />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="ml-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    aria-label="Account menu"
                  >
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                        AO
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <p className="text-sm text-ink">Amara Okafor</p>
                    <p className="text-xs font-normal text-muted-foreground">amara@tum.de</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" hash="privacy">
                      Privacy
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="border-t border-border px-4 py-2 sm:hidden">
            <SearchBar />
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:pb-16">
          {children}
        </main>
      </div>

      {/* Bottom navigation — mobile */}
      <nav
        aria-label="Primary mobile"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card pt-2 pb-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] lg:hidden shadow-lg"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5 items-end">
          {MOBILE_NAV.slice(0, 2).map((item) => (
            <MobileItem key={item.to} item={item} />
          ))}
          <li className="flex justify-center">
            <Link
              to="/upload"
              aria-label="Scan or add a document"
              className="-mt-6 flex size-13 flex-col items-center justify-center rounded-full bg-primary text-primary-foreground shadow-raised transition-transform active:scale-95"
            >
              <ScanLine aria-hidden className="size-5" />
            </Link>
          </li>
          {MOBILE_NAV.slice(2).map((item) => (
            <MobileItem key={item.to} item={item} />
          ))}
        </ul>
      </nav>
    </div>
  );
}

function MobileItem({ item }: { item: NavItem }) {
  return (
    <li>
      <Link
        to={item.to}
        activeOptions={{ exact: item.to === "/" }}
        activeProps={{ className: "text-primary font-semibold" }}
        className="flex flex-col items-center gap-1 px-1 py-1.5 text-[11px] text-ink-soft transition-colors hover:text-ink"
      >
        <item.icon aria-hidden className="size-5" />
        <span className="truncate">{item.label.replace(" Center", "").replace("AI ", "")}</span>
      </Link>
    </li>
  );
}
