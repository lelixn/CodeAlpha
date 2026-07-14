const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn("⚠️ MongoDB Connection Failed!");
        console.warn(error.message);
        console.warn("🔄 Switching to in-memory MOCK DATABASE mode...");
        process.env.MOCK_DB = "true";
        require("../utils/mockDb").enableMockDb();
    }
};

module.exports = connectDB;