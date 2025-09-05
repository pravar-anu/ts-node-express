import dotenv from 'dotenv';

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  mongoDb: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'developement',
  mongoDb: process.env.MONGODB_URL || 'mongodb://localhost:27017/mydatabase',
};

export default config;
