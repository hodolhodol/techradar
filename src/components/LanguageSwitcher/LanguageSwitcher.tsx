import React from "react";

import { useTranslation } from "../../context/LanguageContext";
import styles from "./LanguageSwitcher.module.css";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useTranslation();

  return (
    <div className={styles.switcher}>
      <button
        className={`${styles.button} ${language === "en" ? styles.active : ""}`}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
      <span className={styles.divider}>|</span>
      <button
        className={`${styles.button} ${language === "ko" ? styles.active : ""}`}
        onClick={() => setLanguage("ko")}
      >
        KO
      </button>
    </div>
  );
};
