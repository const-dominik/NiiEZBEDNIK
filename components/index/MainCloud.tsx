import Cloud from "@/components/index/Cloud";
import SelectCourse from "./SelectCourse";
import { useRouter } from "next/navigation";
import type { Option } from "@/types/types";
import ModeChoice from "../admin/ModeChoice";
import { Button } from "@mui/material";
import styles from "@/components/admin/styles/ModeChoice.module.css";

export default function MainCloud() {
    const router = useRouter();

    const onChange = (option: Option | null) => {
        if (option) {
            router.push(`/${option.value}`);
        }
    };

    return (
        <>
            <ModeChoice>
                <Button
                    className={styles.button + " " + styles.picked}
                    variant="contained"
                    onClick={() => router.refresh()}
                >
                    strona główna
                </Button>
                <Button
                    className={styles.button}
                    variant="contained"
                    onClick={() => router.push("/contribute")}
                >
                    kontrybucja
                </Button>
                <Button
                    className={styles.button}
                    variant="contained"
                    onClick={() => router.push("/about")}
                >
                    o n(ii)ezbędniku
                </Button>
            </ModeChoice>
            <Cloud>
                <h1>NiiEZBĘDNIK</h1>
                <SelectCourse onChange={onChange} />
            </Cloud>
        </>
    );
}
