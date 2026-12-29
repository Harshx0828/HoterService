import { Sequelize } from "sequelize";


const sequelize = new Sequelize({
    dialect: "mysql",
    host: "127.0.0.1",
    username: "root",
    password: "2808",
    database: "hotelservice",
    logging: true
});

export default sequelize;
