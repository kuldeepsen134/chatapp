import { Sequelize } from "sequelize";

console.log('process.env>>>>>>>>',process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, process.env.DB_HOST);


export const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER as string,
  process.env.DB_PASSWORD as string,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    // logging: false,
  },
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // 👈 this creates tables automatically

    console.log("Database connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
