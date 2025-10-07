"use client";

import "../../styles/globals.css";
import CenterDiv from "@/components/index/CenterDiv";
import Cloud from "@/components/index/Cloud";
import ContributionForm from "@/components/contribute/ContributionForm";
import CourseElaborate from "@/components/contribute/CourseElaborate";
import styles from "./page.module.css";
import styles2 from "@/components/admin/styles/ModeChoice.module.css";
import { useState, useEffect } from "react";
import type { Mode, Source, ElaborateData, CourseList } from "@/types/types";
import { ThemeProvider } from "@mui/material/styles";
import {
    darkTheme,
    getListWidth,
    getRowWidth,
    getWidth,
    shouldShowList,
    getThankYouMessage,
} from "@/utils/utils";
import ModeChoice from "@/components/admin/ModeChoice";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Page() {
    const [pickedCourses, setPickedCourses] = useState<CourseList>([]);
    const [mode, setMode] = useState<Mode>("base");
    const [source, setSource] = useState<Source>("github");
    const [contributionSent, setContributionSent] = useState(false);
    const [elaborateData, setElaborateData] = useState<ElaborateData>({});
    const [currentlyUnfolded, setCurrentlyUnfolded] = useState<number>(0);
    const [thankYouMessage, setThankYouMessage] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (pickedCourses.length > 1 && currentlyUnfolded !== 0)
            setMode("superlong");
        else if (pickedCourses.length > 0) setMode("long");
        else setMode("base");
    }, [pickedCourses, currentlyUnfolded]);

    const handleSubmit = async () => {
        const response = await fetch(
            "http://localhost:3000/api/contributionRequest",
            {
                method: "POST",
                body: JSON.stringify({ ...elaborateData }),
            }
        );
        if (response.ok) {
            if (setThankYouMessage)
                setThankYouMessage(getThankYouMessage(pickedCourses.length));
            if (setContributionSent) setContributionSent(true);
            setMode("base");
        }
    };

    return (
        <ThemeProvider theme={darkTheme}>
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
                        className={styles2.button + " " + styles2.picked}
                        variant="contained"
                        onClick={() => router.refresh()}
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
                <Cloud mode={mode}>
                    {!contributionSent ? (
                        <>
                            <h1 className={styles.textColor}>
                                Współtwórz NiiEZBĘDNIK!
                            </h1>
                            {!pickedCourses.length && (
                                <div className={styles.quickStart}>
                                    <div>
                                        <p className={styles.label}>
                                            Bardzo szybki start:{" "}
                                        </p>{" "}
                                        przesłanie repozytorium na Githubie to
                                        kontrybucja wystarczająca i znacząca.
                                    </div>
                                    <div>
                                        <p className={styles.label}>
                                            Szybki start:
                                        </p>{" "}
                                        opis formularza i konwencji znajduje się{" "}
                                        <a href="/quick-start" target="_blank">
                                            tutaj
                                        </a>
                                        .
                                    </div>
                                </div>
                            )}
                            <div className={styles.container}>
                                <div style={{ width: getWidth(mode) }}>
                                    <ContributionForm
                                        pickedCourses={pickedCourses}
                                        source={source}
                                        elaborateData={elaborateData}
                                        setPickedCourses={setPickedCourses}
                                        setSource={setSource}
                                        setCurrentlyUnfolded={
                                            setCurrentlyUnfolded
                                        }
                                        setElaborateData={setElaborateData}
                                        setContributionSent={
                                            setContributionSent
                                        }
                                        setThankYouMessage={setThankYouMessage}
                                        submitFunction={handleSubmit}
                                        currentlyUnfolded={currentlyUnfolded}
                                        isSelf={false}
                                    />
                                </div>

                                {!!currentlyUnfolded && (
                                    <div
                                        style={{
                                            width: getRowWidth(mode),
                                        }}
                                    >
                                        {pickedCourses
                                            .filter(
                                                ([id]) =>
                                                    id === currentlyUnfolded
                                            )
                                            .map(([id, name]) => (
                                                <CourseElaborate
                                                    key={id}
                                                    id={id}
                                                    name={name}
                                                    source={source}
                                                    setElaborateData={
                                                        setElaborateData
                                                    }
                                                    elaborateData={
                                                        elaborateData
                                                    }
                                                    currentlyUnfolded={
                                                        currentlyUnfolded
                                                    }
                                                    setCurrentlyUnfolded={
                                                        setCurrentlyUnfolded
                                                    }
                                                />
                                            ))}
                                    </div>
                                )}
                                {shouldShowList(
                                    pickedCourses.length,
                                    currentlyUnfolded !== 0
                                ) && (
                                    <div
                                        style={{
                                            width: getListWidth(mode),
                                        }}
                                        className={styles.list}
                                    >
                                        {pickedCourses
                                            .filter(
                                                (course) =>
                                                    course[0] !==
                                                    currentlyUnfolded
                                            )
                                            .map(([id, name]) => (
                                                <CourseElaborate
                                                    key={id}
                                                    id={id}
                                                    name={name}
                                                    source={source}
                                                    setElaborateData={
                                                        setElaborateData
                                                    }
                                                    elaborateData={
                                                        elaborateData
                                                    }
                                                    currentlyUnfolded={
                                                        currentlyUnfolded
                                                    }
                                                    setCurrentlyUnfolded={
                                                        setCurrentlyUnfolded
                                                    }
                                                />
                                            ))}
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className={styles.centerVertically}>
                            <h1 className={styles.textColor}>
                                Kontrybucja wysłana!
                            </h1>
                            <p className={styles.paragraph}>
                                {thankYouMessage}
                            </p>
                            <p className={styles.signed}>
                                Z poważaniem, <br />
                                Chat GPT
                            </p>
                        </div>
                    )}
                </Cloud>
            </CenterDiv>
        </ThemeProvider>
    );
}
