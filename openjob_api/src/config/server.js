import dotenv from 'dotenv';

dotenv.config();

const serverConfig = {
  host: process.env.HOST,
  port: Number(process.env.PORT),
};

export default serverConfig;