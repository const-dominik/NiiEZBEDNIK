import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";

export async function POST(request: NextRequest) {
    const client = await clientPromise;
    const db = client.db("githubikii");
    const courses = db.collection("githubs");
    const allCourses = await courses.find({}).toArray();
    const courseList = allCourses.map((course) => [
        course.name,
        course.zapisy_id,
    ]);

    return NextResponse.json({ courseList });
}
