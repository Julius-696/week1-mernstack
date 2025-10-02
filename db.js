//connection to mongodb
const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MONGODB CONNECTED");
}

module.exports = { connectDB, mongoose };