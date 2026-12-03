import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Falta MONGODB_URI en .env.local");

const globalForMongo = globalThis as unknown as { mongo?: MongoClient };

const client = globalForMongo.mongo ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") globalForMongo.mongo = client;

export const db = client.db("mini-blog");