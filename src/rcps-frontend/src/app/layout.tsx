import "./globals.css";
import { ReactNode } from "react";
import Link from "next/link";
import { clsx } from "clsx";

export const metadata = {
  title: "RCPS - Project Management",
  description: "Professional Services project and financial performance platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-muted">
        <div className="min-h-screen grid grid-cols-[260px_1fr]">
          <aside className="bg-white border-r p-4">
            <div className="text-xl font-bold mb-4">RCPS</div>
            <nav className="space-y-1 text-sm">
              <NavItem href="/" label="Dashboard" />
              <NavItem href="/clients" label="Clients" />
              <NavItem href="/projects" label="Projects" />
              <NavItem href="/crs" label="Change Requests" />
              <NavItem href="/sows" label="SOWs" />
              <NavItem href="/timesheets" label="Timesheets" />
              <NavItem href="/invoices" label="Invoices" />
              <NavItem href="/revenue" label="Revenue" />
              <NavItem href="/reminders" label="Reminders" />
            </nav>
          </aside>
          <main className="container-page">{children}</main>
        </div>
      </body>
    </html>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted",
        "text-gray-700 hover:text-gray-900"
      )}
    >
      {label}
    </Link>
  );
}
