import mongoose from "mongoose";
import { config } from "./config.js";

async function ConnectionDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("Database Connected Successfully");
        
    } catch (error) {
        console.log(error);
        
    }
}

export default ConnectionDB;