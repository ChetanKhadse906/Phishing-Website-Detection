const mongoose = require('mongoose');
const dns = require('dns');

/**
 * Connect to MongoDB database
 * Uses MONGO_URI from environment variables
 */
const connectDB = async () => {
  try {
    // Set public DNS servers to resolve MongoDB Atlas SRV records on Windows
    try {
      dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
    } catch (e) {
      // Ignore if system restricts setting DNS
    }

    const uri = process.env.MONGO_URI || 'mongodb+srv://Chetan_i:Chetan@backend3.hmae8n5.mongodb.net/MLProject';
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`[Database] MongoDB Connected successfully to host: ${conn.connection.host}`);
    console.log(`[Database] Active Database: ${conn.connection.name}`);
  } catch (error) {
    console.warn(`[Database Warning] Could not connect to MongoDB: ${error.message}`);
    console.warn(`[Database Warning] Please ensure MongoDB is running locally or provide a valid Atlas MONGO_URI in .env`);
  }
};

module.exports = connectDB;
