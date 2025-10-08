const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI );
    console.log('Mongodb connected');
  } catch (error) {
    console.error("Mongodb connection error",error);
    process.exit(1);
  }
};

module.exports = connectDB;