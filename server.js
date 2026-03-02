import "dotenv/config";
import app from "./src/app.js";
import config from "./src/config.js";
import { connectMongo } from "./src/mongo.js";

async function start() {
    await connectMongo(); // conecta mongo 

    app.listen(config.port, () => {
        console.log(`desplegado en http://localhost:${config.port}`);
    });

}

start().catch((err) => {
    console.error("Error iniciando servidor:", err);
    process.exit(1);
});