import React from "react";
import styles from "./styles.module.css";
import MonoIcon from "../MonoIcon";

// left, right panels, a call to action adn a footer icon
// titleAs="h1" when the section title is the page title (e.g. Contributors).
// title={null} renders no heading, for sections that place their own title.
export default ({ children, title, id, titleAs: Title = "h2", pageTop = false }) => {
  return (
    <section className={pageTop ? `${styles.homeSection} ${styles.pageTop}` : styles.homeSection} id={id}>
      {title !== null && <Title className={styles.sectionTitle}>{title}</Title>}

      <div className={styles.sectionContents}>{children}</div>

      <div className={styles.footerImage}>
        <MonoIcon />
      </div>
    </section>
  );
};
