import { Sequelize } from "sequelize";

const sequelize = new Sequelize("node_fulltask", "root", "Phuongthi123", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected DB successfully");
  } catch (error) {
    console.error("❌ Cannot connect DB:", error);
  }
};

export default connectDB;