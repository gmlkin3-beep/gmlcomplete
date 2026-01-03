
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Order = sequelize.define("Order", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    orderNumber: { type: DataTypes.STRING(50), unique: true },
    totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { 
      type: DataTypes.ENUM("pending", "processing", "completed", "cancelled"),
      defaultValue: "pending"
    },
    userId: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: "orders", timestamps: true });

  return Order;
};
