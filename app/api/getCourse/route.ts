import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const id = Number(body.id);

        const client = await clientPromise;
        const db = client.db("githubikii");
        const courses = db.collection("githubs");
        const course = await courses.findOne({ zapisy_id: id });

        if (!course) {
            return NextResponse.json({ error: "Course not found" });
        }
        return NextResponse.json({ course });
    } catch (e) {
        console.log(e);
    }
}
