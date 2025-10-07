import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME;
const COLLECTION_NAME = process.env.COLLECTION_NAME;
if (!MONGO_URI || !DB_NAME || !COLLECTION_NAME) {
    throw new Error("Missing environment variables for MongoDB.");
}
const client = new MongoClient(MONGO_URI).connect();

export default client;
