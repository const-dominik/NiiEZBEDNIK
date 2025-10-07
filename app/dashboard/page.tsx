"use client";

import { useSession } from "next-auth/react";
import "../../styles/globals.css";
import CenterDiv from "@/components/index/CenterDiv";
import Cloud from "@/components/index/Cloud";
import styles from "./page.module.css";
import styles2 from "@/components/admin/styles/Slider.module.css";
import styles3 from "@/components/admin/styles/ModeChoice.module.css";
import { useState } from "react";
import type {
    Mode,
    Source,
    ElaborateData,
    CourseList,
    AdminMode,
} from "@/types/types";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme } from "@/utils/utils";
import { Button } from "@mui/material";
import SelfContribute from "@/components/admin/SelfContribute";
import EditCourse from "@/components/admin/EditCourse";
import Slider from "@/components/admin/Slider";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ModeChoice from "@/components/admin/ModeChoice";
import RefreshIcon from "@mui/icons-material/Refresh";

const Dashboard = () => {
    const { data: session, status } = useSession();
    const [pickedCourses, setPickedCourses] = useState<CourseList>([]);
    const [mode, setMode] = useState<Mode>("base");
    const [adminMode, setAdminMode] = useState<AdminMode>("self-contribution");
    const [source, setSource] = useState<Source>("github");
    const [elaborateData, setElaborateData] = useState<ElaborateData>({});
    const [currentlyUnfolded, setCurrentlyUnfolded] = useState<number>(0);
    const [requestsLength, setRequestsLength] = useState<number>(0);
    const [moveSlider, setMoveSlider] = useState<number>(0); // -1 left, 1 right

    const resetState = () => {
        setPickedCourses([]);
        setMode("base");
        setSource("github");
        setElaborateData({});
        setCurrentlyUnfolded(0);
    };

    if (status === "loading") {
        return <p>Ładowanie...</p>;
    }

    if (!session || !session.user) {
        return <p>You are not authenticated. Please log in.</p>;
    }

    const isAdmin = session?.user.isAdmin;

    if (!isAdmin) {
        return <p>You do not have permission to access this page.</p>;
    }

    const sendContribution = () => {
        const response = fetch("http://localhost:3000/api/saveData", {
            method: "POST",
            body: JSON.stringify({ ...elaborateData }),
            credentials: "include",
        });
        return response;
    };

    const refreshCourses = async () => {
        const response = await fetch(
            "http://localhost:3000/api/refreshCourseList",
            {
                method: "POST",
                credentials: "include",
            }
        );
        return response;
    };

    return (
        <ThemeProvider theme={darkTheme}>
            <div className={styles.withArrows}>
                {adminMode === "slider" && requestsLength > 1 && (
                    <ArrowBackIosNewIcon
                        onClick={() => {
                            setMoveSlider(moveSlider < 0 ? moveSlider - 1 : -1);
                        }}
                    />
                )}
                <CenterDiv>
                    <ModeChoice>
                        <Button
                            className={`${styles3.button} ${
                                adminMode === "self-contribution"
                                    ? styles3.picked
                                    : ""
                            }`}
                            variant="contained"
                            onClick={() => {
                                if (adminMode !== "self-contribution") {
                                    resetState();
                                }
                                setAdminMode("self-contribution");
                            }}
                        >
                            Kontrybucja (admin)
                        </Button>

                        <Button
                            className={`${styles3.button} ${
                                adminMode === "editing" ? styles3.picked : ""
                            }`}
                            variant="contained"
                            onClick={() => {
                                if (adminMode !== "editing") {
                                    resetState();
                                }
                                setAdminMode("editing");
                            }}
                        >
                            Edytuj przedmiot
                        </Button>

                        <Button
                            className={`${styles3.button} ${
                                adminMode === "slider" ? styles3.picked : ""
                            }`}
                            variant="contained"
                            onClick={() => {
                                if (adminMode !== "slider") {
                                    resetState();
                                }
                                setAdminMode("slider");
                            }}
                        >
                            Slajder
                        </Button>
                        <Button
                            onClick={refreshCourses}
                            variant="contained"
                            className={styles3.button}
                        >
                            <RefreshIcon /> Odśwież listę przedmiotów
                        </Button>
                    </ModeChoice>
                    <Cloud mode={mode}>
                        <h1 className={styles.textColor}>Panel admina</h1>
                        {adminMode === "self-contribution" && (
                            <SelfContribute
                                mode={mode}
                                pickedCourses={pickedCourses}
                                setPickedCourses={setPickedCourses}
                                source={source}
                                setSource={setSource}
                                elaborateData={elaborateData}
                                setElaborateData={setElaborateData}
                                currentlyUnfolded={currentlyUnfolded}
                                setCurrentlyUnfolded={setCurrentlyUnfolded}
                                setMode={setMode}
                                resetState={resetState}
                                sendSubmitRequest={sendContribution}
                            ></SelfContribute>
                        )}
                        {adminMode === "editing" && <EditCourse></EditCourse>}
                        {adminMode === "slider" && (
                            <Slider
                                mode={mode}
                                pickedCourses={pickedCourses}
                                setPickedCourses={setPickedCourses}
                                source={source}
                                setSource={setSource}
                                elaborateData={elaborateData}
                                setElaborateData={setElaborateData}
                                currentlyUnfolded={currentlyUnfolded}
                                setCurrentlyUnfolded={setCurrentlyUnfolded}
                                setMode={setMode}
                                resetState={resetState}
                                setRequestsLength={setRequestsLength}
                                moveSlider={moveSlider}
                            ></Slider>
                        )}
                    </Cloud>
                </CenterDiv>
                {adminMode === "slider" && requestsLength > 1 && (
                    <ArrowForwardIosIcon
                        onClick={() => {
                            setMoveSlider(moveSlider > 0 ? moveSlider + 1 : 1);
                        }}
                    />
                )}
            </div>
        </ThemeProvider>
    );
};

export default Dashboard;
