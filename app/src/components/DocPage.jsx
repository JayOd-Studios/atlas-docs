import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { getPage, SITE } from "../data.mjs";
import AnchorHeading from "./AnchorHeading.jsx";
import Helpful from "./Helpful.jsx";
import Pager from "./Pager.jsx";
import { TocMobile, TocRail } from "./Toc.jsx";

export default function DocPage({ slug, children }) {
  const page = getPage(slug);
  const prev = page.prev ? getPage(page.prev) : null;
  const next = page.next ? getPage(page.next) : null;

  return (
    <div className="doc-page">
      <Breadcrumb className="crumbs">
        <BreadcrumbList className="crumbs-list">
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Docs</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <span className="crumb-group">{page.crumbGroup}</span>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{page.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="doc-head">
        <AnchorHeading as="h1" id={page.titleId} className="doc-title">
          {page.title}
        </AnchorHeading>
        <p className="lede">{page.lede}</p>
        <p className="doc-meta">
          <span>{page.readingTime}</span>
          <span className="doc-meta-dot" aria-hidden="true">
            ·
          </span>
          <span>
            Updated <time dateTime={page.updatedISO}>{page.updated}</time>
          </span>
        </p>
        <TocMobile items={page.toc} />
      </header>

      <div className="doc-grid">
        <article className="prose">{children}</article>
        <aside className="toc-rail">
          <TocRail items={page.toc} />
        </aside>
      </div>

      <Pager prev={prev} next={next} />
      <Helpful page={page.slug} />

      <footer className="doc-foot">
        <p>Sample project — Atlas is fictional. A portfolio template by JayOd Studios.</p>
        <div className="doc-foot-links">
          <a
            href={`${SITE.repo}/edit/${SITE.branch}/${page.source}`}
            target="_blank"
            rel="noreferrer"
          >
            Edit this page
          </a>
          <a href={`${SITE.repo}/issues`} target="_blank" rel="noreferrer">
            Report an issue
          </a>
        </div>
      </footer>
    </div>
  );
}
