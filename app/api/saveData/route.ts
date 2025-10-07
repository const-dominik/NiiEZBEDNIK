import { ElaborateData, DbCourse } from "@/types/types";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

async function POST(req: any, res: any) {
    const token = await getToken({ req });
    if (token && token.user?.isAdmin) {
        try {
            const body: ElaborateData = await req.json();
            const client = await clientPromise;
            const db = client.db("githubikii");
            const collection = db.collection("githubs");

            Object.entries(body).forEach(async ([zapisy_id, data]) => {
                const course = await collection.findOne<DbCourse>({
                    zapisy_id: +zapisy_id,
                });

                if (course) {
                    Object.entries(data).forEach(([subroute, urlsString]) => {
                        if (!urlsString) return;
                        if (subroute === "name") return;
                        if (subroute === "github") {
                            if (!course.all.includes(urlsString)) {
                                course.all.push(urlsString);
                            }
                            return;
                        }
                        const urls = urlsString.split("\n");
                        if (!course.subroutes[subroute]) {
                            course.subroutes[subroute] = urls;
                        } else {
                            urls.forEach((url) => {
                                if (!course.subroutes[subroute].includes(url)) {
                                    course.subroutes[subroute].push(url);
                                }
                            });
                        }
                    });

                    await collection.replaceOne(
                        { zapisy_id: +zapisy_id },
                        course
                    );
                }
            });
            return NextResponse.json({ message: "Success" }, { status: 200 });
        } catch (e) {
            console.log(e);
        }
    }

    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}

export { POST as POST };
