import ContributionForm from "@/components/contribute/ContributionForm";
import CourseElaborate from "@/components/contribute/CourseElaborate";
import styles from "@/app/contribute/page.module.css";
import styles2 from "./styles/SelfContribute.module.css";
import {
    getListWidth,
    getRowWidth,
    getWidth,
    shouldShowList,
} from "@/utils/utils";
import type { Mode, Source, ElaborateData, CourseList } from "@/types/types";
import { useEffect, useState } from "react";

type Props = {
    mode: Mode;
    pickedCourses: CourseList;
    setPickedCourses: React.Dispatch<React.SetStateAction<CourseList>>;
    source: Source;
    setSource: React.Dispatch<React.SetStateAction<Source>>;
    elaborateData: ElaborateData;
    setElaborateData: React.Dispatch<React.SetStateAction<ElaborateData>>;
    currentlyUnfolded: number;
    setCurrentlyUnfolded: React.Dispatch<React.SetStateAction<number>>;
    setMode: React.Dispatch<React.SetStateAction<Mode>>;
    resetState: () => void;
    sendSubmitRequest: () => Promise<Response>;
};

const SelfContribute = (props: Props) => {
    const {
        mode,
        pickedCourses,
        setPickedCourses,
        source,
        setSource,
        elaborateData,
        setElaborateData,
        currentlyUnfolded,
        setCurrentlyUnfolded,
        setMode,
        resetState,
        sendSubmitRequest,
    } = props;

    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (pickedCourses.length > 1 && currentlyUnfolded !== 0)
            setMode("superlong");
        else if (pickedCourses.length > 0) setMode("long");
        else setMode("base");
    }, [pickedCourses, currentlyUnfolded]);

    useEffect(() => {
        const coursesInData = Object.keys(elaborateData);
        const coursesInPicked = pickedCourses.map(([id]) => id);
        const coursesToRemove = coursesInData.filter(
            (course) => !coursesInPicked.includes(+course)
        );
        if (coursesToRemove.length === 0) return;
        setElaborateData((prev) => {
            const newElaborateData = { ...prev };
            coursesToRemove.forEach(
                (course) => delete newElaborateData[+course]
            );
            return newElaborateData;
        });
    }, [pickedCourses]);

    const handleSubmit = async () => {
        const response = await sendSubmitRequest();
        if (response.ok) resetState();
        setSuccess(response.ok);
        setError(!response.ok);
        setTimeout(() => {
            setSuccess(false);
            setError(false);
        }, 10000);
    };

    return (
        <>
            <div className={styles.container}>
                <div style={{ width: getWidth(mode) }}>
                    <ContributionForm
                        pickedCourses={pickedCourses}
                        source={source}
                        elaborateData={elaborateData}
                        currentlyUnfolded={currentlyUnfolded}
                        setPickedCourses={setPickedCourses}
                        setSource={setSource}
                        setCurrentlyUnfolded={setCurrentlyUnfolded}
                        setElaborateData={setElaborateData}
                        submitFunction={handleSubmit}
                        isSelf={true}
                    />
                    {error && (
                        <h2 className={styles2.error}>Coś poszło nie tak</h2>
                    )}
                    {success && (
                        <h2 className={styles2.success}>
                            Zmiany zostały zapisane
                        </h2>
                    )}
                </div>

                {!!currentlyUnfolded && (
                    <div
                        style={{
                            width:
                                currentlyUnfolded === 0 ? 0 : getRowWidth(mode),
                        }}
                    >
                        {pickedCourses
                            .filter(([id]) => id === currentlyUnfolded)
                            .map(([id, name]) => (
                                <CourseElaborate
                                    key={id}
                                    id={id}
                                    name={name}
                                    source={source}
                                    setElaborateData={setElaborateData}
                                    elaborateData={elaborateData}
                                    currentlyUnfolded={currentlyUnfolded}
                                    setCurrentlyUnfolded={setCurrentlyUnfolded}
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
                            .filter((course) => course[0] !== currentlyUnfolded)
                            .map(([id, name]) => (
                                <CourseElaborate
                                    key={id}
                                    id={id}
                                    name={name}
                                    source={source}
                                    setElaborateData={setElaborateData}
                                    elaborateData={elaborateData}
                                    currentlyUnfolded={currentlyUnfolded}
                                    setCurrentlyUnfolded={setCurrentlyUnfolded}
                                />
                            ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default SelfContribute;
