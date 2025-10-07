import CenterDiv from "@/components/index/CenterDiv";
import Cloud from "@/components/index/Cloud";
import styles from "./page.module.css";

const QuickStartPage = async () => {
    return (
        <CenterDiv>
            <Cloud mode="long">
                <div className={styles.container}>
                    <div className={styles.part}>
                        <h1>Szybki start</h1>
                    </div>
                    <div className={styles.part}></div>
                </div>
            </Cloud>
        </CenterDiv>
    );
};

export default QuickStartPage;
