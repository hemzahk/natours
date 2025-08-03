const mongoose = require('mongoose');
const dotenv = require('dotenv');

process.on('uncaughtException', () => {
  console.log('uncaught Exception. SHUTTING DOWN...');
  process.exit(1);
});

dotenv.config({ path: './config.env' });
const app = require('./app');

const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);
mongoose.connect(DB).then(() => {
  console.log('Connected successfully');
});

const port = process.env.PORT || 3000;
const server = app.listen(port, 'localhost', () => {
  console.log(`App running on port ${port}`);
});

process.on('unhandledRejection', () => {
  console.log('UNHANDLED REJECTION. SHUTTING DOWN...');
  server.close(() => process.exit(1));
});
