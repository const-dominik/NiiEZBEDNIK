import "../../styles/globals.css";
import clientPromise from "../../lib/mongodb";
import { CourseData } from "@/types/types";
import CourseClient from "@/components/course/CourseClient";

export const dynamicParams = false;
export async function generateStaticParams() {
    const client = await clientPromise;
    const db = client.db("githubikii");
    const collection = db.collection("githubs");

    const courses = await collection.find({}).toArray();
    const courseList = courses.map<CourseData>((course) => [
        course.zapisy_id,
        course.name,
    ]);

    return courseList.map((course) => ({
        course: String(course[0]),
    }));
}

export default async function Course({
    params,
}: {
    params: { course: string };
}) {
    return <CourseClient course={params.course} />;
}
