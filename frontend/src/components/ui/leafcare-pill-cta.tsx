import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./leafcare-pill-cta.module.css";

interface LeafCarePillCtaProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Tactile pill CTA adapted from Uiverse (0x-Sarthak, MIT License)
 * and mapped to LeafCare's botanical ink and lime tokens.
 */
export function LeafCarePillCta({
  href,
  label,
  className,
}: LeafCarePillCtaProps) {
  return (
    <Link href={href} className={cn(styles.cta, className)}>
      <span className={styles.label}>{label}</span>
      <svg
        className={styles.icon}
        viewBox="0 0 13 10"
        aria-hidden="true"
      >
        <path d="M1,5 L11,5" />
        <polyline points="8 1 12 5 8 9" />
      </svg>
    </Link>
  );
}
