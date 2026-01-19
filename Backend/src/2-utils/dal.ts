import mysql from "mysql2/promise";
import config from "./app-config";

async function execute(sql: string, values: any[] = []): Promise<any> {
    try {
        const connection = await mysql.createConnection({
            host: config.mysqlHost,
            user: config.mysqlUser,
            password: config.mysqlPassword,
            database: config.mysqlDatabase,
        });

        const [result] = await connection.execute(sql, values);

        await connection.end();

        return result;
    } catch (err) {
        console.error("Database error:", err);
        throw err;
    }
}

export default {
    execute
};
