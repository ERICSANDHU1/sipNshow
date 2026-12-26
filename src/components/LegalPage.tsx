import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, legal } from "@/data/legal";
import { email } from "@/data/site";
import styles from "./LegalPage.module.css";

type Document = (typeof legal)[keyof typeof legal];

export default function LegalPage({ document }: { document: Document }) {
  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <small>Last updated <time dateTime="2026-12-26">26 December 2026</time></small>
        <h1>{document.title}</h1>
        <p>{document.intro}</p>
      </div>
      <div className={styles.body}>
        <aside>
          <nav aria-label="Legal documents">
            {Object.values(legal).map(({ title, href }) =>
              <Link key={href} href={href} aria-current={document.href === href ? "page" : undefined}>
                {title}<ArrowUpRight aria-hidden size={18}/>
              </Link>
            )}
          </nav>
          <address>
            <strong>{company.name}</strong>
            CIN: {company.cin}
            <p>Registered office<br/>{company.office}</p>
            <a href={"mailto:" + email}>{email}</a>
          </address>
        </aside>
        <div>
          {document.sections.map(([title, ...paragraphs], index) =>
            <section key={title}>
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{title}</h2>
                {paragraphs.map(text => <p key={text}>{text}</p>)}
              </div>
            </section>
          )}
          <section>
            <ArrowUpRight aria-hidden/>
            <div>
              <h2>Contact us</h2>
              <p>{document.contact}</p>
              <a href={"mailto:" + email + "?subject=" + encodeURIComponent(document.subject)}>{email}</a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
