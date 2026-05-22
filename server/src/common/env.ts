import dotenv from "dotenv";

dotenv.config();

export const POSTGRES = {
  USERNAME: process.env.PLSQL_USERNAME || "",
  PASSWORD: process.env.PLSQL_PASSWORD || "",
  HOST: process.env.PLSQL_HOST || "",
  DATABASE: process.env.PLSQL_DATABASE || "",
};
