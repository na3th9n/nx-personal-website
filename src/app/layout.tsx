import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Sidebar } from "@/components/Sidebar";
import { content } from "@/lib/content";
import { LinkGroups } from "@/components/LinkGroups";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const { site, labels, sidebar } = content;

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    title: site.name,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary", title: site.name, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#F3EAD8",
};

// Runs before first paint so a returning visitor's collapsed sidebar never jumps.
const sidebarScript = `try{if(localStorage.getItem("sidebar-collapsed")==="1")document.documentElement.setAttribute("data-sidebar","collapsed")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: sidebarScript }} />
      </head>
      <body>
          <a href="#content" className="skip-link">
            {labels.skip_to_content}
          </a>
          <div className="shell">
            <Sidebar
              monogram={sidebar.monogram}
              nav={[
                { href: "/", label: labels.nav_about },
                { href: "/projects", label: labels.nav_projects },
                { href: "/experience", label: labels.nav_experience },
                { href: "/writing", label: labels.nav_writing },
                ...(sidebar.goodreads
                  ? [{ href: sidebar.goodreads, label: labels.nav_books }]
                  : []),
              ]}
              linkGroups={sidebar.link_groups}
              labels={{
                mainNav: labels.main_nav,
                collapse: labels.collapse_sidebar,
                expand: labels.expand_sidebar,
              }}
            />
            <main id="content" className="main" tabIndex={-1}>
              {children}
              {sidebar.link_groups.length > 0 && (
                <footer className="mobile-footer">
                  <LinkGroups groups={sidebar.link_groups} />
                </footer>
              )}
            </main>
          </div>
        <Analytics />
      </body>
    </html>
  );
}
