"use client";

import { useRouter } from "next/navigation";
import CenterDiv from "@/components/index/CenterDiv";
import DisplayCourse from "@/components/course/DisplayCourse";
import ModeChoice from "@/components/admin/ModeChoice";
import { Button } from "@mui/material";
import styles2 from "@/components/admin/styles/ModeChoice.module.css";

const CourseClient = (params: { course: string }) => {
    const router = useRouter();
    return (
        <CenterDiv>
            <ModeChoice>
                <Button
                    className={styles2.button}
                    variant="contained"
                    onClick={() => router.push("/")}
                >
                    strona główna
                </Button>
                <Button
                    className={styles2.button}
                    variant="contained"
                    onClick={() => router.push("/contribute")}
                >
                    kontrybucja
                </Button>
                <Button
                    className={styles2.button}
                    variant="contained"
                    onClick={() => router.push("/about")}
                >
                    O n(ii)ezbędniku
                </Button>
            </ModeChoice>
            <DisplayCourse courseId={params.course} />
        </CenterDiv>
    );
};

export default CourseClient;
