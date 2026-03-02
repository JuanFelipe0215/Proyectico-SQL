import { MongoClient } from "mongodb";

let logsCollection;

export async function connectMongo() {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
    const dbName = process.env.MONGO_DB || "app";
    const collectionName = process.env.MONGO_COLLECTION || "logs";

    const client = new MongoClient(uri);
    await client.connect();

    const db = client.db(dbName);
    logsCollection = db.collection(collectionName);

    console.log("Mongo conectado y logs listo");
}

export async function saveLog(action, meta = {}) {
    try {
        if (!logsCollection) return; // si aún no ha conectado
        await logsCollection.insertOne({
            action,
            meta,
            created_at: new Date(),
        });
    } catch (err) {
        console.log("saveLog falló:", err.message);
    }
}

export async function getLogs() {
    if (!logsCollection) return [];
    return logsCollection.find().sort({ created_at: -1 }).toArray();
}