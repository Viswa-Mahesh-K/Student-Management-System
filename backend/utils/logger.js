import winston from "winston";

const logger = winston.createLogger({

    level: "info",

    format: winston.format.combine(
        winston.format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss"
        }),

        winston.format.json()
    ),

    transports: [

        // Display logs in terminal
        new winston.transports.Console(),

        // Store logs in error.log
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error"
        }),

        // Store all logs in combined.log
        new winston.transports.File({
            filename: "logs/activity.log"
        })

    ]

});

export default logger;
