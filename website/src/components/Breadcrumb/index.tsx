import { useLocation } from "@docusaurus/router";
import Link from "@docusaurus/Link";
import { useThemeConfig } from "@docusaurus/theme-common";
import routes from "@generated/routes";
import { prettifySegment } from "@site/src/content/catalogUtils";
import styles from "./index.module.css";

type DocusaurusRouteConfig = { path?: string; routes?: DocusaurusRouteConfig[] };
type NavbarItem = { to?: string; label?: string; items?: NavbarItem[] };

function collectRegisteredPaths(routeList: DocusaurusRouteConfig[]): string[] {
  const out: string[] = [];
  for (const entry of routeList) {
    if (typeof entry.path === "string") {
      out.push(entry.path);
    }
    if (Array.isArray(entry.routes)) {
      out.push(...collectRegisteredPaths(entry.routes));
    }
  }
  return out;
}

const KNOWN_ROUTE_PATHS = new Set(collectRegisteredPaths(routes as DocusaurusRouteConfig[]));

function isRegisteredRoute(pathname: string): boolean {
  const normalized = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  if (KNOWN_ROUTE_PATHS.has(normalized)) return true;
  return KNOWN_ROUTE_PATHS.has(`${normalized}/`);
}

// Segments that never get a crumb of their own: the /catalogs prefix, the DEV
// channel and release versions such as v2025.10.
function isFilteredPartType(part: string): boolean {
  return /^v\d+(\.\d+)+$/.test(part) || part === "catalogs" || part === "DEV";
}

// Labels that should not follow the navbar or the default formatting.
const LABEL_OVERRIDES: Record<string, string> = {
  "/catalogs/core": "Common Cloud Controls",
  "/catalogs/core/core": "Common Cloud Controls",
  "/cfi": "CFI",
};

function collectNavbarLabels(items: NavbarItem[], out = new Map<string, string>()): Map<string, string> {
  for (const item of items) {
    if (item.to && item.label) out.set(item.to, item.label);
    if (item.items) collectNavbarLabels(item.items, out);
  }
  return out;
}

function labelFor(path: string, part: string, navbarLabels: Map<string, string>): string {
  if (LABEL_OVERRIDES[path]) return LABEL_OVERRIDES[path];
  if (navbarLabels.has(path)) return navbarLabels.get(path)!;
  // Catalog item IDs such as CCC.Core.CN12 are shown verbatim.
  if (part.includes(".")) return part;
  return prettifySegment(part);
}

type Crumb = { label: string; to: string; isLink: boolean };

const Breadcrumb = () => {
  const location = useLocation();
  const navbarLabels = collectNavbarLabels(useThemeConfig().navbar.items as NavbarItem[]);
  const pathParts = location.pathname.split("/").filter(Boolean);
  // The last visible segment is the current page, even when hidden segments
  // such as DEV or a version follow it in the URL.
  let lastVisibleIndex = pathParts.length - 1;
  while (lastVisibleIndex > 0 && isFilteredPartType(pathParts[lastVisibleIndex])) lastVisibleIndex--;

  // A segment that is not a page of its own (e.g. the /catalogs/database
  // category) is merged into the crumb after it, so "database > relational"
  // becomes "Database - Relational" and every crumb but the last is a link.
  const crumbs: Crumb[] = [];
  let pendingLabel: string | null = null;
  pathParts.forEach((part, index) => {
    if (isFilteredPartType(part)) return;
    const to = "/" + pathParts.slice(0, index + 1).join("/");
    let label = labelFor(to, part, navbarLabels);
    if (pendingLabel && pendingLabel !== label) label = `${pendingLabel} - ${label}`;
    pendingLabel = null;

    const isLast = index === lastVisibleIndex;
    if (!isLast && !isRegisteredRoute(to)) {
      pendingLabel = label;
      return;
    }
    crumbs.push({ label, to, isLink: !isLast && isRegisteredRoute(to) });
  });
  if (pendingLabel) crumbs.push({ label: pendingLabel, to: location.pathname, isLink: false });

  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        <li className={styles.item}>
          <Link to="/" className={styles.link}>Home</Link>
        </li>
        {crumbs.map(({ label, to, isLink }, i) => {
          const isCurrent = i === crumbs.length - 1;
          return (
            <li key={to} className={styles.item}>
              <span aria-hidden="true" className={styles.separator}>&gt;</span>
              {isLink ? (
                <Link to={to} className={styles.link}>{label}</Link>
              ) : (
                <span className={styles.current} aria-current={isCurrent ? "page" : undefined}>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
