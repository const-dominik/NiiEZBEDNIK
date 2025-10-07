import { ElaborateData, DbCourse } from "@/types/types";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

async function POST(req: any, res: any) {
    const token = await getToken({ req });
    if (token && token.user?.isAdmin) {
        try {
            const body: DbCourse = await req.json();
            if (body._id) delete body._id;
            const client = await clientPromise;
            const db = client.db("githubikii");
            const courses = db.collection("githubs");

            Object.keys(body.subroutes).forEach((key) => {
                if (
                    body.subroutes[key].filter((x) => x.length !== 0).length ===
                    0
                ) {
                    delete body.subroutes[key];
                }
            });

            if (body) {
                await courses.replaceOne({ zapisy_id: body.zapisy_id }, body);
            }

            return NextResponse.json({ message: "Success" }, { status: 200 });
        } catch (e) {
            console.log(e);
        }
    }

    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}

export { POST as POST };
