import { NextResponse, NextRequest } from "next/server";
import clientPromise from "../../../lib/mongodb";
import { getToken } from "next-auth/jwt";

export async function POST(request: NextRequest) {
    const token = await getToken({ req: request });
    if (token && token.user?.isAdmin) {
        const client = await clientPromise;

        const db = client.db("githubikii");
        const requests = db.collection("requests");

        const allRequests = await requests.find({}).toArray();

        return NextResponse.json({ requests: allRequests });
    } else {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
}
