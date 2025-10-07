import type { Option, DbCourse } from "@/types/types";
import { useEffect, useState } from "react";
import SelectCourse from "@/components/index/SelectCourse";
import { Button, TextField } from "@mui/material";
import styles from "@/components/contribute/styles/CourseElaborate.module.css";
import styles2 from "./styles/SelfContribute.module.css";

const EditCourse = () => {
    const [courseData, setCourseData] = useState<DbCourse | null>(null);

    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);

    const resetState = () => {
        setCourseData(null);
    };

    const onChange = async (option: Option | null) => {
        if (option) {
            setCourseData(null);
            const response = await fetch(
                "http://localhost:3000/api/getCourse",
                {
                    method: "POST",
                    body: JSON.stringify({ id: option.value }),
                }
            );
            const data = await response.json();

            setCourseData(data.course);
        }
        setSuccess(false);
        setError(false);
    };

    const onGithubChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (courseData) {
            setCourseData({
                ...courseData,
                all: e.target.value.split("\n"),
            });
        }
    };

    const onFieldChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (courseData) {
            setCourseData({
                ...courseData,
                subroutes: {
                    ...courseData.subroutes,
                    [e.target.name]: e.target.value.split("\n"),
                },
            });
        }
    };

    const handleSubmit = async () => {
        if (courseData) {
            const response = await fetch(
                "http://localhost:3000/api/editCourse",
                {
                    method: "POST",
                    body: JSON.stringify(courseData),
                    credentials: "include",
                }
            );
            if (response.ok) resetState();
            setSuccess(response.ok);
            setError(!response.ok);
            setTimeout(() => {
                setSuccess(false);
                setError(false);
            }, 10000);
        }
    };

    const shouldShowSubmit = () => {
        if (!courseData) return false;
        return (
            courseData.all.length > 0 ||
            Object.values(courseData.subroutes).some(
                (value) => value.length > 0
            )
        );
    };

    return (
        <div>
            <div style={{ width: "80%", margin: "1rem auto" }}>
                <SelectCourse onChange={onChange}></SelectCourse>
            </div>
            {courseData && (
                <div className={styles.container}>
                    <>
                        <TextField
                            value={courseData.all.join("\n")}
                            label="Githubs"
                            multiline
                            fullWidth
                            margin="normal"
                            onChange={onGithubChange}
                        />
                        {Object.entries(courseData.subroutes).map(
                            ([key, value]) => (
                                <TextField
                                    key={key}
                                    margin="normal"
                                    value={value.join("\n")}
                                    label={key}
                                    name={key}
                                    multiline
                                    fullWidth
                                    onChange={onFieldChange}
                                />
                            )
                        )}
                        <Button
                            variant="contained"
                            className={styles.submit}
                            onClick={handleSubmit}
                            disabled={!shouldShowSubmit()}
                        >
                            Potwierdź
                        </Button>
                    </>
                </div>
            )}
            {error && <h2 className={styles2.error}>Coś poszło nie tak</h2>}
            {success && (
                <h2 className={styles2.success}>Zmiany zostały zapisane</h2>
            )}
        </div>
    );
};

export default EditCourse;
