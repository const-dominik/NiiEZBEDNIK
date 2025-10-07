import { useEffect, useState } from "react";
import SelfContribute from "./SelfContribute";
import {
    ContributionRequest,
    CourseList,
    ElaborateData,
    Mode,
    Source,
} from "@/types/types";
import styles from "./styles/Slider.module.css";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import styles2 from "./styles/SelfContribute.module.css";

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
    setRequestsLength: React.Dispatch<React.SetStateAction<number>>;
    moveSlider: number;
};
const Slider = (props: Props) => {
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
        setRequestsLength,
        moveSlider,
    } = props;
    const [requests, setRequests] = useState<ContributionRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [confirmReject, setConfirmReject] = useState(false);
    const [selectedRequestId, setSelectedRequestId] = useState("");
    const [rejected, setRejected] = useState(false);
    const [currentRequest, setCurrentRequest] = useState<number>(-1);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const requests = await fetch(
                "http://localhost:3000/api/getRequests",
                {
                    method: "POST",
                    credentials: "include",
                }
            );
            const data = await requests.json();

            setRequests(data.requests);
            setRequestsLength(data.requests.length);
            if (data.requests.length > 0) {
                setCurrentRequest(0);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (moveSlider > 0) {
            if (currentRequest < requests.length - 1) {
                setRequest(requests[currentRequest + 1]);
                setCurrentRequest(currentRequest + 1);
            } else {
                setRequest(requests[0]);
                setCurrentRequest(0);
            }
        } else if (moveSlider < 0) {
            if (currentRequest > 0) {
                setRequest(requests[currentRequest - 1]);
                setCurrentRequest(currentRequest - 1);
            } else {
                setRequest(requests[requests.length - 1]);
                setCurrentRequest(requests.length - 1);
            }
        }
    }, [moveSlider]);

    const setRequest = (request: ContributionRequest) => {
        if (request) {
            setElaborateData(request);
            setPickedCourses(
                Object.entries(request)
                    .filter(([id, data]) => id !== "github" && id !== "_id")
                    // @ts-ignore
                    .map(([id, data]) => [+id, data.name])
            );
            setRequestsLength(requests.length);
        }
    };

    useEffect(() => {
        if (requests.length === 1) {
            setRequest(requests[0]);
            setCurrentRequest(0);
            setRequestsLength(1);
        } else if (requests && requests.length > 0) {
            setRequest(requests[currentRequest]);
        } else {
            setCurrentRequest(-1);
            setRequestsLength(0);
        }
    }, [requests, currentRequest]);

    const resolveRequest = async () => {
        const response = await fetch("http://localhost:3000/api/saveData", {
            method: "POST",
            body: JSON.stringify(elaborateData),
            credentials: "include",
        });
        await rejectRequest(requests[0]._id);

        return response;
    };

    const rejectRequest = async (id: string) => {
        const response = await fetch(
            "http://localhost:3000/api/rejectRequest",
            {
                method: "POST",
                body: JSON.stringify({
                    id: id,
                }),
                credentials: "include",
            }
        );
        if (response.ok) {
            setRequests(
                requests
                    .slice(0, currentRequest)
                    .concat(requests.slice(currentRequest + 1))
            );
        }
        return response;
    };

    const handleRejectConfirmation = (id: string) => {
        setSelectedRequestId(id);
        setConfirmReject(true);
    };

    const handleRejectRequest = async () => {
        const resp = await rejectRequest(selectedRequestId);
        if (resp.ok) {
            resetState();
            setRejected(true);
            setTimeout(() => {
                setRejected(false);
            }, 10000);
            setConfirmReject(false);
        }
    };

    return (
        <>
            {loading && <p>Loading...</p>}
            {requests.length === 0 && !loading && (
                <h3 className={styles.info}>Brak kontrybucji! Fajrant!</h3>
            )}
            {requests.length > 0 && (
                <>
                    <h3 className={styles.info}>
                        Kontrybucja: {currentRequest + 1}/{requests.length}
                    </h3>
                    <Button
                        variant="outlined"
                        className={styles.rejectButton}
                        onClick={() =>
                            handleRejectConfirmation(
                                requests[currentRequest]._id
                            )
                        }
                    >
                        Odrzuć
                    </Button>
                    <Dialog
                        open={confirmReject}
                        onClose={() => setConfirmReject(false)}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description"
                    >
                        <DialogTitle id="alert-dialog-title">
                            Potwierdź odrzucenie
                        </DialogTitle>
                        <DialogContent>
                            <DialogContentText id="alert-dialog-description">
                                Jesteś pewny/a, że checsz odrzucić tę
                                kontrybucję? Ta akcja nie może zostać cofnięta.
                            </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                            <Button
                                onClick={() => setConfirmReject(false)}
                                color="primary"
                            >
                                Anuluj
                            </Button>
                            <Button
                                onClick={handleRejectRequest}
                                color="primary"
                                autoFocus
                            >
                                Odrzuć
                            </Button>
                        </DialogActions>
                    </Dialog>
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
                        sendSubmitRequest={resolveRequest}
                    />
                    {rejected && (
                        <h2 className={styles2.success}>Odrzucono!</h2>
                    )}
                </>
            )}
        </>
    );
};

export default Slider;
