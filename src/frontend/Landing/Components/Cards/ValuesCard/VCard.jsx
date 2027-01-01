import React from "react";

import styles from "./ValuesCard.module.css";

export default function VCard({ title, desc, Icon, color }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon_container}>
        <Icon color={color} />
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
