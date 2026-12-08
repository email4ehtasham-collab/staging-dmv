import Link from "next/link";
import type { ReactNode } from "react";
import Badge from "@/components/Common/Badge";
import Button from "@/components/Common/Button";
import Container from "@/components/Common/Container";
import SectionHeading from "@/components/Common/SectionHeading";
import styles from "./bethesda-guide.module.scss";

// Reusable service-area sections (cards, tables, notes) in the Bethesda guide design.
// Pages pass their own data, so each county or city page keeps its content in its page file.

export type AreaCardIcon = "pin" | "check" | "list";

export type AreaCard = {
  name: string;
  tag: string;
  text: ReactNode;
  href?: string;
  linkLabel?: string;
};

type SectionTone = "permits" | "costs";

function CardIcon({ icon }: { icon: AreaCardIcon }) {
  if (icon === "check") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="m12 3 7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m8.8 12 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (icon === "list") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 3h6v3H9zM8.5 11l1.5 1.5 3-3M8.5 16.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 6v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="13.8" r="1" fill="currentColor" />
    </svg>
  );
}

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  text?: ReactNode;
  tone?: SectionTone;
  children: ReactNode;
};

function SectionShell({ id, eyebrow, title, text, tone, children }: SectionShellProps) {
  return (
    <section id={id} className={`${styles.section}${tone ? ` ${styles[tone]}` : ""}`} aria-labelledby={`${id}-title`}>
      <Container>
        <SectionHeading
          className={styles.heading}
          id={`${id}-title`}
          align="center"
          eyebrow={<Badge>{eyebrow}</Badge>}
          title={title}
          text={text}
        />
        {children}
      </Container>
    </section>
  );
}

type AreaCardsProps = Omit<SectionShellProps, "children"> & {
  icon?: AreaCardIcon;
  /** Desktop columns (default 4). */
  columns?: 3 | 4 | 5;
  items: AreaCard[];
  note?: ReactNode;
  banner?: { text: ReactNode; ctaLabel: string; href?: string };
};

/** Grid of tagged cards: neighborhoods, communities, reasons, checklists. */
export function AreaCards({ icon = "pin", columns = 4, items, note, banner, ...shell }: AreaCardsProps) {
  return (
    <SectionShell {...shell}>
      <div className={`${styles.neighborhoodGrid}${columns === 3 ? ` ${styles.gridThree}` : columns === 5 ? ` ${styles.gridFive}` : ""}`}>
        {items.map((item) => (
          <article className={styles.neighborhoodCard} key={item.name}>
            <div className={styles.neighborhoodTag}>{item.tag}</div>
            <div>
              <span className={styles.neighborhoodIcon}>
                <CardIcon icon={icon} />
              </span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              {item.href && item.linkLabel ? (
                <p>
                  <Link href={item.href}>{item.linkLabel} →</Link>
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {note ? <p className={styles.tableNote}>{note}</p> : null}

      {banner ? (
        <div className={styles.confirmBanner}>
          <p>{banner.text}</p>
          <Button href={banner.href ?? "/contact-us"} className={styles.confirmButton}>
            {banner.ctaLabel}
          </Button>
        </div>
      ) : null}
    </SectionShell>
  );
}

/** "Yes" / "Usually no" badge for permit tables. */
export function PermitStatus({ required, label }: { required: boolean; label?: string }) {
  return <span className={required ? styles.statusYes : styles.statusNo}>{label ?? (required ? "Yes" : "Usually no")}</span>;
}

/** Highlighted cell value (used for prices and extra reviews). */
export function Amount({ children }: { children: ReactNode }) {
  return <span className={styles.amount}>{children}</span>;
}

type AreaTableProps = Omit<SectionShellProps, "children"> & {
  columns: string[];
  /** First cell of each row is the row header. */
  rows: ReactNode[][];
  note?: ReactNode;
  children?: ReactNode;
};

/** Section with a heading, a data table, an optional note and extra content (e.g. AreaNoteCard). */
export function AreaTable({ columns, rows, note, children, ...shell }: AreaTableProps) {
  return (
    <SectionShell {...shell}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th scope="col" key={c}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th scope="row" key={j}>
                      {cell}
                    </th>
                  ) : (
                    <td key={j}>{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note ? <p className={styles.tableNote}>{note}</p> : null}
      {children}
    </SectionShell>
  );
}

/** Callout card with an info icon, used under tables. */
export function AreaNoteCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.noteCard}>
      <span className={styles.noteIcon}>
        <AlertIcon />
      </span>
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}
