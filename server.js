import express from 'express';
import http from 'http';
import device from 'express-device';
import useragent from 'express-useragent';
import dotenv from 'dotenv';
import cors from 'cors';
import router from './routes/authroute.js';
import connectDB from './database.js';

dotenv.config();

const app = express();

// Required on Vercel so express-rate-limit v7 trusts X-Forwarded-For
app.set('trust proxy', 1);

app.use(cors());
app.use(express.json());
app.use(device.capture());
app.use(useragent.express());

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Ensure MongoDB connection is ready before handling API routes in serverless
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use(router);

if (!process.env.VERCEL) {
  const server = http.createServer(app);
  const port = process.env.PORT || 5000;
  connectDB().catch(() => {});
  server.listen(port, () => {
    console.log(`server run at ${port}`);
  });
}

export default app;
