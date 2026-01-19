import dotenv from "dotenv";
dotenv.config();

class AppConfig {
    public port = +process.env.PORT!;
    public mysqlHost = process.env.MYSQL_HOST!;
    public mysqlUser = process.env.MYSQL_USER!;
    public mysqlPassword = process.env.MYSQL_PASSWORD!;
    public mysqlDatabase = process.env.MYSQL_DATABASE!;
    public usersImagesAddress = `http://localhost:${this.port}/api/admin/vacations/images/`;

}

const appConfig = new AppConfig();


export default appConfig;
