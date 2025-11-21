import Link from "next/link";

import styles from "./QuadrantLink.module.css";

import Pie from "@/components/Icons/Pie";
import { useTranslation } from "@/context/LanguageContext";
import { getLabel } from "@/lib/data";
import { Quadrant } from "@/lib/types";
import { cn } from "@/lib/utils";

interface QuadrantLinkProps {
  quadrant: Quadrant;
  label?: string;
  className?: string;
}
export function QuadrantLink({
  quadrant,
  label,
  className,
}: QuadrantLinkProps) {
  const { t } = useTranslation();
  const displayLabel = label || t("zoomIn");

  return (
    <Link className={cn(styles.link, className)} href={`/${quadrant.id}`}>
      <Pie className={styles.icon} />
      <span className={styles.label}>{displayLabel}</span>
    </Link>
  );
}
