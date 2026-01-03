
const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const User = sequelize.define("User", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(255), allowNull: false },
    firstName: { type: DataTypes.STRING(50), allowNull: true },
    lastName: { type: DataTypes.STRING(50), allowNull: true },
    role: { type: DataTypes.ENUM("customer", "admin", "staff"), defaultValue: "customer" },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: "users", timestamps: true });

  User.prototype.toJSON = function() {
    const values = { ...this.get() };
    delete values.password;
    return values;
  };

  return User;
};
