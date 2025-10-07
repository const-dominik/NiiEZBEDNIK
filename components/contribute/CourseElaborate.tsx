import styles from "./styles/CourseElaborate.module.css";
import { ChangeEvent, useEffect, useState } from "react";
import type { ElaborateData, Source } from "@/types/types";
import {
    TextField,
    Button,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Grid,
    SelectChangeEvent,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { isError } from "@/utils/utils";

type CourseElaborateProps = {
    id: number;
    name: string;
    source: Source;
    setElaborateData: (data: ElaborateData) => void;
    elaborateData: ElaborateData;
    currentlyUnfolded?: number;
    setCurrentlyUnfolded?: (id: number) => void;
};

export default function CourseElaborate({
    id,
    name,
    source,
    setElaborateData,
    elaborateData,
    currentlyUnfolded,
    setCurrentlyUnfolded,
}: CourseElaborateProps) {
    const [showForm, setShowForm] = useState(false);
    const [fields, setFields] = useState<string[]>([]);
    const [pickedField, setPickedField] = useState<string>();
    const [newField, setNewField] = useState("");

    const handleFormToggle = () => {
        if (setCurrentlyUnfolded) {
            if (showForm) {
                setCurrentlyUnfolded(0);
            } else {
                setCurrentlyUnfolded(id);
            }
        }
    };

    useEffect(() => {
        setShowForm(id === currentlyUnfolded);
    }, [currentlyUnfolded]);

    useEffect(() => {
        if (pickedField) {
            handleNewField();
        }
    }, [pickedField]);

    useEffect(() => {
        const getFields = async () => {
            console.log(id);
            const response = await fetch(
                "http://localhost:3000/api/getCourse",
                {
                    method: "POST",
                    body: JSON.stringify({ id }),
                }
            );
            const data = await response.json();
            console.log(data);

            const fields = Object.keys(data.course.subroutes);
            setFields((fds) => [...fds, ...fields]);
        };
        getFields();
    }, []);

    const handleNewField = () => {
        const fieldNameCopy = newField;
        setNewField("");
        setElaborateData({
            ...elaborateData,
            [id]: {
                ...elaborateData[id],
                [fieldNameCopy]: "",
            },
        });
        setFields(fields.filter((f) => f !== fieldNameCopy));
    };

    const handleSelectChange = (event: SelectChangeEvent) => {
        setPickedField(event.target.value);
        setNewField(event.target.value);
    };

    const handleGithubChange = (e: ChangeEvent<HTMLInputElement>) => {
        setElaborateData({
            ...elaborateData,
            [id]: {
                ...elaborateData[id],
                github: e.target.value,
            },
        });
    };

    const changeNewField = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewField(e.target.value);
    };

    return (
        <div className={styles.container}>
            <label onClick={handleFormToggle} style={{ position: "relative" }}>
                {showForm ? `${name} ▾` : `${name} ▴`}
            </label>

            {showForm && (
                <div>
                    {source === "github" && (
                        <TextField
                            fullWidth
                            label="Repozytorium kursu"
                            variant="outlined"
                            margin="normal"
                            value={elaborateData[id]?.github}
                            onChange={handleGithubChange}
                            error={isError(elaborateData[id]?.github || "")}
                            helperText={
                                isError(elaborateData[id]?.github || "")
                                    ? "Niepoprawny URL"
                                    : ""
                            }
                        />
                    )}
                    {!!fields.length && (
                        <FormControl fullWidth>
                            <InputLabel id="add-to-field">
                                Dodaj do istniejącej kategorii
                            </InputLabel>
                            <Select
                                fullWidth
                                label="Dodaj do istniejącej kategorii"
                                labelId="add-to-field"
                                value={pickedField}
                                onChange={handleSelectChange}
                            >
                                {fields.map((field) => (
                                    <MenuItem value={field} key={field}>
                                        {field}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    )}
                    <Grid container alignItems="center" spacing={2}>
                        <Grid item xs={9}>
                            <TextField
                                fullWidth
                                label="Dodaj nową kategorię"
                                variant="outlined"
                                margin="normal"
                                value={newField}
                                onChange={changeNewField}
                            />
                        </Grid>
                        <Grid item xs={1}>
                            <Button
                                variant="contained"
                                onClick={handleNewField}
                            >
                                <AddIcon />
                            </Button>
                        </Grid>
                    </Grid>

                    {Object.entries(elaborateData[id] || {})
                        .filter(
                            ([key, val]) =>
                                val !== undefined &&
                                key !== "github" &&
                                key !== "_id" &&
                                key !== "name"
                        )
                        .map(([fieldName]) => {
                            const changeHandler = (
                                event: ChangeEvent<HTMLInputElement>
                            ) => {
                                const targetName = fieldName;
                                const value = event.target.value;

                                setElaborateData({
                                    ...elaborateData,
                                    [id]: {
                                        ...elaborateData[id],
                                        [targetName]: value,
                                    },
                                });
                            };

                            const removeHandler = () => {
                                setElaborateData({
                                    ...elaborateData,
                                    [id]: {
                                        ...elaborateData[id],
                                        [fieldName]: undefined,
                                    },
                                });
                            };

                            return (
                                <Grid
                                    container
                                    alignItems="center"
                                    spacing={2}
                                    key={fieldName}
                                >
                                    <Grid item xs={9}>
                                        <TextField
                                            fullWidth
                                            multiline
                                            label={fieldName}
                                            variant="outlined"
                                            margin="normal"
                                            onChange={changeHandler}
                                            value={
                                                elaborateData[id]?.[
                                                    fieldName
                                                ] || ""
                                            }
                                            error={isError(
                                                elaborateData[id]?.[
                                                    fieldName
                                                ] || ""
                                            )}
                                            helperText={
                                                isError(
                                                    elaborateData[id]?.[
                                                        fieldName
                                                    ] || ""
                                                )
                                                    ? "Niepoprawny URL"
                                                    : ""
                                            }
                                        />
                                    </Grid>
                                    <Grid item xs={1}>
                                        <Button onClick={removeHandler}>
                                            <DeleteIcon />
                                        </Button>
                                    </Grid>
                                </Grid>
                            );
                        })}
                </div>
            )}
        </div>
    );
}
