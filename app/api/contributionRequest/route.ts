import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { CourseData, ElaborateData } from "@/types/types";

export async function POST(request: NextRequest) {
    const client = await clientPromise;
    const db = client.db("githubikii");
    const courses = db.collection("githubs");
    const requests = db.collection("requests");

    try {
        const body: ElaborateData = await request.json();

        const allCourses = await courses.find({}).toArray();
        const ids = allCourses.map((course) => course.zapisy_id);
        const dataIds = Object.keys(body);
        const adversaryCourses = dataIds.filter(
            (id) => !ids.includes(+id) && id !== "github"
        );
        adversaryCourses.forEach((id) => delete body[+id]);

        Object.keys(body).forEach((id) => {
            if (id === "github") return;
            const course = allCourses.find(
                (course) => course.zapisy_id === +id
            );
            if (course) {
                body[+id] = {
                    name: course.name,
                    ...body[+id],
                };
            }
        });

        await requests.insertOne(body);

        return NextResponse.json({ msg: "git majonez dziecko" });
    } catch (e) {
        console.log(e);
    }
}
