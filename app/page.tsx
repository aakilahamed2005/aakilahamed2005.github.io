import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import styles from "./page.module.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Change this to your real email or contact link
const CONTACT_URL = "mailto:aakilahamed2005@gmail.com";

export const metadata: Metadata = {
  title: "Under Development | aakilahamed.me",
  description:
    "This webpage is under development. It will be available soon with a big announcement.",
};

export default function Home() {
  return (
    <div className={`${styles.page} ${inter.className}`}>
      {/* 3D grid tunnel converging into the middle */}
      <div className={styles.tunnel} aria-hidden="true">
        <div className={`${styles.face} ${styles.floor}`} />
        <div className={`${styles.face} ${styles.ceiling}`} />
        <div className={`${styles.face} ${styles.left}`} />
        <div className={`${styles.face} ${styles.right}`} />
        <div className={styles.vignette} />
      </div>

      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <span className={styles.accent}>&gt;</span>.aakilahamed.me
        </Link>
        <a href={CONTACT_URL} className={styles.cta}>
          Keep Touch
        </a>
      </header>

      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="title">
          <div className={styles.cardTop}>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              // status: building
            </span>

            <h1 id="title" className={styles.title}>
              WebPage under
              <br />
              development
              <span className={styles.cursor} aria-hidden="true">
                _
              </span>
            </h1>

            <div className={styles.progress} aria-hidden="true">
              <span className={styles.progressBar} />
            </div>
          </div>

          <div className={styles.cardBottom}>
            <div>
              <p className={styles.subtitle}>
                [+] Will be available soon with a{" "}
                <span className={styles.accent}>big announcement</span>.
              </p>
              <span className={styles.pill}>// Stay Tuned</span>
            </div>

            <div className={styles.symbols} aria-hidden="true">
              <span>(</span>
              <span>]</span>
              <span>{"{"}</span>
              <span>;</span>
              <span>:</span>
              <span>&amp;</span>
              <span>)</span>
              <span>@</span>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        © 2026 aakilahamed.me
      </footer>
    </div>
  );
}