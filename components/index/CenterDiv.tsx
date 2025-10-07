import React from "react";
import styles from "./styles/CenterDiv.module.css";

export default function CenterDiv({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return <div className={styles.center}>{children}</div>;
}
