import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { getToken } from "next-auth/jwt";
import { ObjectId } from "bson";

export async function POST(request: NextRequest) {
    const token = await getToken({ req: request });
    const body = await request.json();
    if (token && token.user?.isAdmin) {
        const client = await clientPromise;
        const db = client.db("githubikii");
        const collection = db.collection("requests");

        const request = await collection.deleteOne({
            _id: ObjectId.createFromHexString(body.id),
        });

        if (request.deletedCount === 1) {
            return NextResponse.json({ message: "Success" }, { status: 200 });
        }

        return NextResponse.json(
            { message: "Request not found" },
            { status: 404 }
        );
    } else {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
}
