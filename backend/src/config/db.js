import mongoose from 'mongoose';
// import dotenv from 'dotenv';

// dotenv.config();

export const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        // await mongoose.connect("mongodb+srv://mrshubhamgupta66_db_user:XLsiwDXCP6rcmV4t@cluster0.qdlrxau.mongodb.net/notes_db?appName=Cluster0");

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);//1 means exit with failure
    }
}
export default connectDB;