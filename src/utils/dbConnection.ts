import { MongoClient, ServerApiVersion } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_DB_URI as string;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

export async function mongoDbConnection() {
    try {
        await client.connect();
        await client.db("admin").command({ ping: 1 });
        if (process.env.NODE_ENV !== 'production') {
            console.log("School Database connected to MongoDB successfully on " + process.env.NODE_ENV + " environment.");
        } else {
            console.log("School Database connected to MongoDB successfully on " + process.env.NODE_ENV + " environment.");
        }
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
    } finally {
        await client.close();
    }
}