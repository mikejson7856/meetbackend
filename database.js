import mongoose from 'mongoose';

const mongouri =
  process.env.MONGODB_URI ||
  'mongodb+srv://monamak426:MGxdusgeVrZdHxoH@database.umouihz.mongodb.net/meetdatabase?retryWrites=true&w=majority&appName=database';

let cached = globalThis.__mongooseCache;
if (!cached) {
  cached = globalThis.__mongooseCache = { conn: null, promise: null };
}

/**
 * Connect to MongoDB with connection caching for serverless environments.
 */
const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongouri)
      .then((mongooseInstance) => {
        console.log('mongo connected');
        return mongooseInstance;
      })
      .catch((err) => {
        cached.promise = null;
        console.error('mongo connection error:', err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export default connectDB;



