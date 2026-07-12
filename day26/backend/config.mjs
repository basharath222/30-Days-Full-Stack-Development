import dotenv from 'dotenv';
dotenv.config();
const mongodb=process.env.mongodb;
const port=process.env.port;

export {mongodb,port};