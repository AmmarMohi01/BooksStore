import express from 'express';
import { PORT, mongoDBURL } from './config.js';
import mongoose from 'mongoose';
import booksRoute from './routes/booksRoute.js';
import cors from 'cors';

const app = express();
app.disable('x-powered-by');
app.use(express.json({limit: '64kb'}));
app.use(cors({origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'}));
app.get('/', (request, response) => response.status(200).json({status:'UP'}));
app.use('/books', booksRoute);
mongoose.connect(mongoDBURL).then(() => {
  app.listen(PORT, () => console.log('Book API listening on port ' + PORT));
}).catch(() => {
  console.error('MongoDB connection failed; check configuration.');
  process.exitCode = 1;
});
