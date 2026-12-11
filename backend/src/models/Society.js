
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Society = sequelize.define(
  "Society",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    category: {
      type: DataTypes.STRING(80),
      allowNull: false,
    },

    presidentName: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    contactEmail: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },

    status: {
      type: DataTypes.ENUM("active", "inactive"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "societies",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Society;
