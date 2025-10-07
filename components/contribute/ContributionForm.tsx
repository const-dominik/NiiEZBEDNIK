"use client";

import { ChangeEvent, useState } from "react";
import {
    TextField,
    FormLabel,
    Button,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    SelectChangeEvent,
} from "@mui/material";
import styles from "./styles/ContributionForm.module.css";
import PickCourses from "./PickCourses";
import type { Source, ElaborateData, CourseList } from "@/types/types";
import { isError } from "@/utils/utils";

type ContributionFormProps = {
    pickedCourses: CourseList;
    source: Source;
    elaborateData: ElaborateData;
    setPickedCourses: (picked: CourseList) => void;
    setSource: (source: Source) => void;
    setCurrentlyUnfolded: (id: number) => void;
    setElaborateData: (data: ElaborateData) => void;
    setContributionSent?: (sent: boolean) => void;
    setThankYouMessage?: (message: string) => void;
    submitFunction: () => Promise<void>;
    isSelf: boolean;
    currentlyUnfolded: number;
};

export default function ContributionForm({
    setPickedCourses,
    source,
    setSource,
    setCurrentlyUnfolded,
    elaborateData,
    setElaborateData,
    submitFunction,
    isSelf,
    pickedCourses,
    currentlyUnfolded,
}: ContributionFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const checkErrorInData = () =>
        Object.entries(elaborateData).some(([key, data]) => {
            if (key === "github")
                return elaborateData[key]
                    ? isError(elaborateData[key] || "")
                    : false;
            if (key === "_id") return false;
            return Object.entries(data).some(
                ([key, element]) => key !== "name" && isError(element || "")
            );
        });

    const anyDataFilled = () =>
        Object.values(elaborateData).some((data) =>
            Object.values(data).some(
                (element) => element !== undefined && element !== ""
            )
        );

    const shouldShowSubmit = () => {
        return (
            !checkErrorInData() &&
            ((source === "github" &&
                elaborateData["github"] &&
                !isError(elaborateData["github"]) &&
                !isSelf) ||
                (source === "github" &&
                    isSelf &&
                    pickedCourses.length &&
                    anyDataFilled()) ||
                (source === "external" && anyDataFilled()))
        );
    };

    const getMessage = () => {
        return source === "github"
            ? "Przedmioty w repozytorium (opcjonalne)"
            : "Przedmioty z innych źródeł";
    };

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setElaborateData({ ...elaborateData, github: e.target.value });
    };

    const handleSelectChange = (event: SelectChangeEvent) => {
        setSource(event.target.value as Source);
    };

    const handleSubmit = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        await submitFunction();
        setIsSubmitting(false);
    };

    return (
        <div className={styles.container}>
            <FormControl fullWidth>
                <InputLabel id="source-label">Źródło</InputLabel>
                <Select
                    label="Source"
                    labelId="source-label"
                    value={source}
                    onChange={handleSelectChange}
                >
                    <MenuItem value="github">Github</MenuItem>
                    <MenuItem value="external">Inne</MenuItem>
                </Select>
                {source === "github" && (
                    <TextField
                        fullWidth
                        label="Repozytorium"
                        variant="outlined"
                        margin="normal"
                        onChange={onChange}
                        value={elaborateData["github"] || ""}
                        error={isError(elaborateData["github"] || "")}
                        helperText={
                            isError(elaborateData["github"] || "")
                                ? "Niepoprawny URL"
                                : ""
                        }
                    />
                )}
                <div className={styles.textAlignLeft}>
                    <FormLabel className={styles.label}>
                        {getMessage()}
                    </FormLabel>
                    <PickCourses
                        setPicked={setPickedCourses}
                        setCurrentlyUnfolded={setCurrentlyUnfolded}
                        elaborateData={elaborateData}
                        setElaborateData={setElaborateData}
                        currentlyUnfolded={currentlyUnfolded}
                        pickedCourses={pickedCourses}
                    />
                </div>

                <Button
                    variant="contained"
                    className={styles.submit}
                    onClick={handleSubmit}
                    disabled={!shouldShowSubmit()}
                >
                    Prześlij
                </Button>
            </FormControl>
        </div>
    );
}
