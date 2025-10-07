"use client";

import "../styles/globals.css";
import Cloud from "@/components/index/Cloud";
import CenterDiv from "@/components/index/CenterDiv";

import ModeChoice from "@/components/admin/ModeChoice";
import { Button } from "@mui/material";
import styles2 from "@/components/admin/styles/ModeChoice.module.css";
import { useRouter } from "next/navigation";

export const metadata = {
    title: "nIIezbędnik | Dashboard",
};

export default function NotFound() {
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
                    o n(ii)ezbędniku
                </Button>
            </ModeChoice>
            <Cloud>
                <h1>404</h1>
                <p>Ta strona nie istnieje.</p>
            </Cloud>
        </CenterDiv>
    );
}
