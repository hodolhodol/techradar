import styles from "./Footer.module.css";

import { SocialLinks } from "@/components/SocialLinks/SocialLinks";
import { useTranslation } from "@/context/LanguageContext";
import { getAppName, getImprintUrl, getLogoUrl } from "@/lib/data";

export function Footer() {
  const { t } = useTranslation();
  const logoUrl = getLogoUrl();
  return (
    <div className={styles.footer}>
      <div className={styles.branding}>
        <img src={logoUrl} className={styles.logo} alt={getAppName()} />
        <p className={styles.description}>{t("footer")}</p>
        <SocialLinks className={styles.socialLinks} />
      </div>
      <a href={getImprintUrl()} className={styles.imprint} target="_blank">
        {t("imprint")}
      </a>
    </div>
  );
}
