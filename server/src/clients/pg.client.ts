import pkg from "pg";
import { POSTGRES } from "../common/env.ts";
const { Client } = pkg;
 
/**
* The configuration for the PostgreSQL client
* @type {Object}
*/
const config = {
  user: POSTGRES.USERNAME,
  host: POSTGRES.HOST,
  database: POSTGRES.DATABASE,
  password: POSTGRES.PASSWORD,
  port: 5432,
  ssl: { rejectUnauthorized: false },
  dialect: "postgres",
  dialectOptions: {
    ssl: { require: true },
  },
};
 
/**
* Execute a PL/SQL query
* @param {string} query - The query to execute
* @param {Array} values - The values to pass to the query
* @returns {Promise<Object>} - Returns the result of the query
*/
export async function executePLSQLQuery(query:string, values: any[]) {
  const client = new Client(config);
  try {
    await client.connect();
    return await client.query(query, values);
  } catch (err) {
    await client.query("ROLLBACK");
    return false;
  } finally {
    await client.end();
  }
}
 
/**
* Execute a bulk data PL/SQL query
* @param {string} query - The query to execute
* @returns {Promise<Object>} - Returns the result of the query
*/
export async function executeBulkDataPLSQLQuery(query:string) {
  const client = new Client(config);
  try {
    await client.connect();
    return await client.query(query);
  } catch (err) {
    await client.query("ROLLBACK");
    return false;
 
  } finally {
    await client.end();
  }
}