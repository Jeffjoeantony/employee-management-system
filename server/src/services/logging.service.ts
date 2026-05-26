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
}