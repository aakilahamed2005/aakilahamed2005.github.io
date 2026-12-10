import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Change this to your real email or contact link
const CONTACT_URL = "mailto:aakilahamed2005@gmail.com";

export const metadata: Metadata = {
  title: "My Portfolio",
  description:
    "My personal developer portfolio",
};

export default function Home() {
  return (
      <footer className={styles.footer}>
        
      </footer>
    </div>
  );
}