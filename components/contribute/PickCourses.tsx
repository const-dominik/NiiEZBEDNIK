"use client";

import React from "react";
import Select, { MultiValue } from "react-select";
import { useState, useEffect } from "react";
import styles from "./styles/ContributionForm.module.css";
import type { ElaborateData, Option, CourseData } from "@/types/types";
import { selectStyles } from "@/utils/utils";

type SelectCourseProps = {
    setPicked: (picked: CourseData[]) => void;
    setCurrentlyUnfolded: (id: number) => void;
    setElaborateData: (data: ElaborateData) => void;
    elaborateData: ElaborateData;
    currentlyUnfolded: number;
    pickedCourses: CourseData[];
};

const responseGuard = async (data: any) => {
    if (!data.courseList || !Array.isArray(data.courseList)) {
        console.error("Invalid response from server:", data);
        return { courseList: [] };
    }
    return data as { courseList: [name: string, id: number][] };
};

export default function SelectCourse({
    setPicked,
    setCurrentlyUnfolded,
    setElaborateData,
    elaborateData,
    currentlyUnfolded,
    pickedCourses,
}: SelectCourseProps) {
    const [courses, setCourses] = useState<[name: string, id: number][]>([]);
    const [isMounted, setIsMounted] = useState(false);
    const id = Date.now().toString();

    // Must be deleted once
    // https://github.com/JedWatson/react-select/issues/5459 is fixed.
    useEffect(() => setIsMounted(true), []);

    useEffect(() => {
        const fetchCourses = async () => {
            const response = await fetch(
                "http://localhost:3000/api/getCourseList",
                {
                    method: "POST",
                }
            );
            const data = await response.json();
            console.log(data);
            const { courseList } = await responseGuard(data);
            setCourses(courseList);
        };
        fetchCourses();
    }, []);

    const options = courses.map<Option>((course) => ({
        value: course[1],
        label: course[0],
    }));

    const onChange = (options: MultiValue<Option>) => {
        const deletedCourses = Object.keys(elaborateData).filter(
            (course) =>
                !options.map((option) => option.value).includes(+course) &&
                course !== "github"
        );
        const addedCourses = options.filter(
            (option) =>
                !Object.keys(elaborateData).includes(option.value.toString())
        );
        const newElaborateData = { ...elaborateData };
        deletedCourses.forEach((course) => delete newElaborateData[+course]);
        addedCourses.forEach((course) => (newElaborateData[course.value] = {}));
        setElaborateData(newElaborateData);
        setPicked(options.map((option) => [option.value, option.label]));
        if (
            addedCourses.length > 0 ||
            deletedCourses.includes(currentlyUnfolded.toString())
        ) {
            const lastIndex = options.length - 1;
            if (lastIndex >= 0) setCurrentlyUnfolded(options[lastIndex].value);
        }
    };

    return isMounted ? (
        <Select
            id={id}
            className={styles.blue}
            styles={selectStyles}
            isMulti
            options={options}
            onChange={onChange}
            value={pickedCourses.map((course) => ({
                value: course[0],
                label: course[1],
            }))}
            noOptionsMessage={() => "Brak opcji"}
        />
    ) : null;
}
