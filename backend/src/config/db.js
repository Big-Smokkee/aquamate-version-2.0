const mongoose = require('mongoose');

/**
 * Establishes a connection to the MongoDB Atlas cluster.
 * Uses environment variable MONGODB_URI loaded via dotenv.
 */
const connectDB = async () => {
    try {
        console.log("⏳ Attempting to connect to MongoDB Atlas...");

        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            // Options can be added here if needed in future updates
        });

        console.log(`===============================================`);

        // MongoDB Host string shown cleanly in logs
        console.log(`🍃 MongoDB Connected Successfully!`);
        console.log(`🔗 Cluster Host: ${conn.connection.host}`);
        console.log(`===============================================`);
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        // Exit process with failure code if database fails to ignite
        process.exit(1);
    }
};

module.exports = connectDB;