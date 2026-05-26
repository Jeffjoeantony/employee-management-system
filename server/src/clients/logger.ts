import winston from "winston";
import fs from "fs";

const LOG_DIR = "./logs";

if(!fs.existsSync(LOG_DIR)){
    fs.mkdirSync(LOG_DIR);
}

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.Console(),

        new winston.transports.File({
            filename: "./logs/combined.log",
        }),

        new winston.transports.File({
            filename: "./logs/error.log",
            level: "error",
        })
    ]
})

export default logger;