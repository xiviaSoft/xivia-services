import Link from "next/link";
import Navbar from "@/Component/layouts/Navbar";
import Footer from "@/Component/common/Footer";
import { LAST_UPDATED } from "@/data/legal";
import styles from "./LegalPage.module.css";

function Paragraphs({ items }) {
  return items?.map((text) => (
    <p key={text} className={styles.para}>
      {text}
    </p>
  ));
}

export default function LegalPage({ doc, otherDoc }) {
  return (
    <div className={styles.page}>
      <Navbar />

      <header className={`container ${styles.hero}`}>
        <span className="section-label">Legal</span>
        <h1 className={styles.title}>{doc.title}</h1>
        <p className={styles.updated}>Last updated {LAST_UPDATED}</p>
        <p className={styles.intro}>{doc.intro}</p>
      </header>

      <div className={`container ${styles.layout}`}>
        <nav className={`glass ${styles.toc}`} aria-label="On this page">
          <p className={styles.tocTitle}>On this page</p>
          <ol>
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
          {otherDoc && (
            <Link href={`/${otherDoc.slug}`} className={styles.other}>
              Read our {otherDoc.title} →
            </Link>
          )}
        </nav>

        <article className={`glass ${styles.article}`}>
          {doc.sections.map((section, index) => (
            <section key={section.id} id={section.id} className={styles.section}>
              <h2 className={styles.heading}>
                <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
                {section.heading}
              </h2>
              <Paragraphs items={section.body} />
              {section.list && (
                <ul className={styles.list}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <Paragraphs items={section.after} />
              {section.privacyLink && (
                <p className={styles.para}>
                  <Link href="/privacy" className={styles.inline}>
                    Read the Privacy Policy
                  </Link>
                </p>
              )}
              {section.contactLink && (
                <a href="/#contactus" className={`btn btn-primary ${styles.cta}`}>
                  Contact XiviaSoft
                </a>
              )}
            </section>
          ))}
        </article>
      </div>

      <Footer />
    </div>
  );
}
