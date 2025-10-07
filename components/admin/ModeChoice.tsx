import styles from "./styles/ModeChoice.module.css";

const ModeChoice = ({ children }: { children: React.ReactNode }) => {
    return <div className={styles.modeChoice}>{children}</div>;
};

export default ModeChoice;
