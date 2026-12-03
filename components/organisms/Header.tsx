import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { DesktopNavigation } from "@/components/organisms/DesktopNavigation";
import { MobileNavigation } from "@/components/organisms/MobileNavigation";

export function Header() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link
          href={ROUTES.home}
          className="brand-mark tech-label text-sm font-bold text-primary"
        >
          &lt;KM /&gt;
        </Link>

        <DesktopNavigation />

        <MobileNavigation />
      </nav>
    </header>
  );
}
