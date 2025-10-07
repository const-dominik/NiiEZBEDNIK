"use client";

import React from "react";
import Select from "react-select";
import { useState, useEffect } from "react";
import type { Option } from "@/types/types";
import { selectStyles } from "@/utils/utils";

const responseGuard = async (data: any) => {
    if (!data.courseList || !Array.isArray(data.courseList)) {
        console.error("Invalid response from server:", data);
        return { courseList: [] };
    }
    return data as { courseList: [name: string, id: number][] };
};

export default function SelectCourse({
    onChange,
}: {
    onChange: (option: Option | null) => void;
}) {
    const [courses, setCourses] = useState<[name: string, id: number][]>([]);
    const [isMounted, setIsMounted] = useState(false);
    const id = Date.now().toString();

    // Must be deleted once
    // https://github.com/JedWatson/react-select/issues/5459 is fixed.
    useEffect(() => setIsMounted(true), []);

    useEffect(() => {
        const fetchCourses = async () => {
            const response = await fetch("/api/getCourseList", {
                method: "POST",
            });
            const data = await response.json();
            const { courseList } = await responseGuard(data);
            setCourses(courseList);
        };
        fetchCourses();
    }, []);

    const options = courses.map<Option>((course) => ({
        value: course[1],
        label: course[0],
    }));

    return isMounted ? (
        <Select
            id={id}
            options={options}
            onChange={onChange}
            styles={selectStyles}
            placeholder="Wyszukaj przedmiot..."
            noOptionsMessage={() => "Brak opcji"}
        />
    ) : null;
}
