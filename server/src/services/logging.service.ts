import { pool } from "../clients/index.ts";

export class LoggingService {
  static async insertRequestLog(
    method: string,
    endpoint: string,
    statusCode: number,
    responseTime: number,
    ipAddress: string,
    userAgent: string,
    logLevel: string
  ) {
    await pool.query(
      `
      INSERT INTO request_logs(
        method,
        endpoint,
        status_code,
        response_time,
        ip_address,
        user_agent,
        log_level
      )
      VALUES($1, $2, $3, $4, $5, $6, $7)
      `,
      [
        method,
        endpoint,
        statusCode,
        responseTime,
        ipAddress,
        userAgent,
        logLevel
      ]
    );
  }

  static async insertErrorLog(
    errorName: string,
    errorMessage: string,
    stackTrace: string,
    endpoint: string,
    method: string,
    ipAddress: string
  ) {
    await pool.query(
      `
      INSERT INTO error_logs(
        error_name,
        error_message,
        stack_trace,
        endpoint,
        method,
        ip_address
      )
      VALUES($1, $2, $3, $4, $5, $6)
      `,
      [
        errorName,
        errorMessage,
        stackTrace,
        endpoint,
        method,
        ipAddress
      ]
    );
  }

  static async getLogs(limit: number = 10, offset: number = 0) {
    const [data, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM request_logs ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query(`SELECT COUNT(*) AS total FROM request_logs`),
    ]);
    return {
      rows: data.rows,
      total: Number(countResult.rows[0]?.total ?? 0),
    };
  }

  static async getErrorLogs(limit: number = 10, offset: number = 0) {
    const [data, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM error_logs ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query(`SELECT COUNT(*) AS total FROM error_logs`),
    ]);
    return {
      rows: data.rows,
      total: Number(countResult.rows[0]?.total ?? 0),
    };
  }

  static async getAuditLogs(limit: number = 10, offset: number = 0) {
    const [data, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query(`SELECT COUNT(*) AS total FROM audit_logs`),
    ]);
    return {
      rows: data.rows,
      total: Number(countResult.rows[0]?.total ?? 0),
    };
  }
}