import Link from "next/link";
import "./globals.css";

/**
 * Fallback for requests that never reach a language (normally impossible: the middleware maps
 * every page URL to a language, and unknown pages show src/app/[locale]/not-found.tsx).
 * The root layout has no <html>, so this page renders its own.
 */
export default function RootNotFound() {
  return (
    <html lang="de-CH">
      <body style={{ fontFamily: "Montserrat, system-ui, sans-serif", background: "#FAF9F5", color: "#0E1A28", textAlign: "center", padding: "120px 20px" }}>
        <p style={{ color: "#8A6508", letterSpacing: ".14em", textTransform: "uppercase", fontSize: "12px" }}>Fehler 404</p>
        <h1 style={{ color: "#163A5F", fontWeight: 500 }}>Diese Seite wurde nicht gefunden.</h1>
        <p>
          <Link href="/" style={{ color: "#8A6508" }}>Zur Startseite</Link>
        </p>
      </body>
    </html>
  );
}
