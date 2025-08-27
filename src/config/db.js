// db/connectDb.js
import mongoose from 'mongoose';

const db = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.error("❌ MONGODB_URI is not defined in the environment variables.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default db;


// // db/connectDb.js
// import mongoose from 'mongoose';

// const db = async () => {
//   const mongoUri = process.env.MONGODB_URI;

//   if (!mongoUri) {
//     console.error("❌ MONGODB_URI is not defined in the environment variables.");
//     process.exit(1);
//   }

//   try {
//     await mongoose.connect(mongoUri, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log("✅ MongoDB connected successfully");
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error.message);
//     process.exit(1);
//   }
// };

// export default db;