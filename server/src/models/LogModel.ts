import { pool } from "../clients/index.ts"

export class LogModel{
    static async insertLog(
        method: string,
        endpoint: string,
        statusCode: number,
        responseTime: number 
    ) {
        await pool.query(
            `
            INSERT INTO logs
            (method, endpoint, status_code, response_time)
            VALUES ($1, $2, $3, $4)
            `,
            [method, endpoint, statusCode, responseTime]
        )
    }

    static async insertRequestLog(
        method: string,
        endpoint: string,
        statusCode: number,
        responseTime: number,
        ipAddress: string,
        userAgent: string,
        logLevel: string
    ){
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
                VALUES ($1, $2, $3, $4, $5, $6, $7)
            `,
            [method, endpoint, statusCode, responseTime, ipAddress, userAgent, logLevel]
        )
    }
}