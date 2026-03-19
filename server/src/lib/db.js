import mongoose from "mongoose";

export const connectDB = async () => {
    try {        
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL IS NOT SET")
        }        
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongo db is conneted at:", conn.connection.host)
    } catch (error) {
        console.error("Error in connection", error)
        process.exit(1)//1 means error, 0 means success
    }
}