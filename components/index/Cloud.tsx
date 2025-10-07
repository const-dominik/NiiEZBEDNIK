import React from "react";
import styles from "./styles/Cloud.module.css";
import type { Mode } from "@/types/types";

export default function Cloud({
    children,
    mode,
}: {
    children: React.ReactNode;
    mode?: Mode;
}) {
    const getStyles = () => {
        switch (mode) {
            case "long":
                return [styles.cloud, styles.width60].join(" ");
            case "superlong":
                return [styles.cloud, styles.width90].join(" ");
            default:
                return styles.cloud;
        }
    };

    return <div className={getStyles()}>{children}</div>;
}
