"use client";

import ModeChoice from "@/components/admin/ModeChoice";
import CenterDiv from "@/components/index/CenterDiv";
import Cloud from "@/components/index/Cloud";
import { Button } from "@mui/material";
import styles2 from "@/components/admin/styles/ModeChoice.module.css";
import { useRouter } from "next/navigation";
import Source from "@/components/course/Source";

const AboutPage = () => {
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
                    className={styles2.button + " " + styles2.picked}
                    variant="contained"
                    onClick={() => router.refresh()}
                >
                    o n(ii)ezbędniku
                </Button>
            </ModeChoice>
            <Cloud>
                <h1>NiiEZBĘDNIK</h1>
                <div style={{ textAlign: "left" }}>
                    <p>
                        Głównym celem NiiEZBĘDNIKa jest skupienie w jednym
                        miejscu wszystkich rozwiązań i materiałów edukacyjnych z
                        przedmiotów dostępnych na Instytucie Informatyki,
                        rozrzuconych po odmętach internetu.
                    </p>
                    <p>
                        Strona rozwija się poprzez kontrybucje, więc gorąco
                        zachęcam do ich tworzenia - od Githubów i rozwiązań,
                        przez materiały edukacyjne, po ciekawe artykuły/filmy
                        związane z tematyką przedmiotu.
                    </p>
                    <p>
                        Wszelkie uwagi, propozycje zmian, błędy lub jakikolwiek
                        feedback można przesyłać na Discordzie.
                    </p>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                        <Source
                            url={
                                "[sharobury](https://discord.com/users/363038285020266496)"
                            }
                        ></Source>
                    </div>
                </div>
            </Cloud>
        </CenterDiv>
    );
};

export default AboutPage;
