import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { JSDOM } from "jsdom";
import type { Course } from "@/types/types";
import { getToken } from "next-auth/jwt";

const COURSES_ROUTE = "https://zapisy.ii.uni.wroc.pl/courses/semester/";
const BASE_SEMESTER = 345;
const COURSES_SELECTOR = "#courses-data";
const ALL_COURSES: Record<string, number> = {};

const getCourses = async (semester: number) => {
    const url = `${COURSES_ROUTE}${semester}`;
    const response = await fetch(url);

    if (response.status === 404) {
        return updateCourses();
    }

    const text = await response.text();
    const dom = new JSDOM(text);
    const document = dom.window.document;
    const courses = document.querySelector(COURSES_SELECTOR);
    const coursesData = JSON.parse(courses?.textContent || "{}");

    coursesData.forEach((course: Course) => {
        ALL_COURSES[course.name] = course.id;
    });

    getCourses(semester + 1);
};

const updateCourses = async () => {
    const client = await clientPromise;
    const db = client.db("githubikii");
    const collection = db.collection("githubs");

    const dbCourses = await collection.find({}).toArray();
    const courses = dbCourses.map((course) => course.name);
    const newCourses = Object.entries(ALL_COURSES).filter(
        ([name]) => !courses.includes(name)
    );

    newCourses.forEach(async (course) => {
        await collection.insertOne({
            name: course[0],
            all: [],
            subroutes: {},
            zapisy_id: course[1],
        });
    });
};

export async function POST(request: NextRequest) {
    const token = await getToken({ req: request });
    if (token && token.user?.isAdmin) {
        await getCourses(BASE_SEMESTER);

        return NextResponse.json({ message: "Courses updated" });
    } else {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
}
