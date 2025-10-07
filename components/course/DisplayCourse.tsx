"use client";

import { useEffect, useState } from "react";
import Cloud from "../index/Cloud";
import { DbCourse } from "@/types/types";
import PickCategory from "./PickCategory";
import { CategoryOption } from "@/types/types";
import Source from "./Source";
import styles from "./styles/DisplayCourse.module.css";

const DisplayCourse = ({ courseId }: { courseId: string }) => {
    const [data, setData] = useState<DbCourse | null>(null);
    const [selected, setSelected] = useState<CategoryOption>({
        label: "githuby",
        value: "githuby",
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getGithubs = async (course: string) => {
            const response = await fetch(
                "http://localhost:3000/api/getCourse",
                {
                    method: "POST",
                    body: JSON.stringify({ id: course }),
                }
            );
            const data = await response.json();
            setData(data.course);
            setLoading(false);
        };
        getGithubs(courseId);
    }, []);

    useEffect(() => {
        if (data) {
            document.title = `NiiEZBĘDNIK | ${data.name}`;
        }
    }, [data]);

    const hasData = () =>
        Boolean(
            data && (data.all.length || Object.keys(data.subroutes).length)
        );

    return (
        <Cloud>
            <h2>{data?.name}</h2>
            {loading && <p>Ładowanie...</p>}
            {!hasData() && !loading && (
                <>
                    <p>
                        Brak materiałów dla tego przedmiotu. Jeśli jakieś
                        znajdziesz, dodaj je przez formularz kontrybucji (to
                        super proste i szybkie!). Kolejni użytkownicy będą Ci
                        wdzięczni!
                    </p>
                </>
            )}
            {data && hasData() && (
                <>
                    <PickCategory
                        course={data}
                        setSelected={setSelected}
                        selected={selected}
                    />
                    <div className={styles.sourcesContainer}>
                        {selected.value === "githuby" &&
                            data.all.map((github) => (
                                <Source url={github} key={github} />
                            ))}
                        {selected.value !== "githuby" &&
                            data.subroutes[selected.value].map((url) => (
                                <Source url={url} key={url} />
                            ))}
                    </div>
                </>
            )}
        </Cloud>
    );
};

export default DisplayCourse;
