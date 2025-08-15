import app from './app';
import connectDB from './config/db';
import telegramJob from './jobs/telegram.job';

connectDB();

telegramJob.start();

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on port ${PORT}`);
});
