
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Event = sequelize.define(
  "Event",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    eventDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    venue: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    organizer: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("upcoming", "completed", "cancelled"),
      allowNull: false,
      defaultValue: "upcoming",
    },
  },
  {
    tableName: "events",
    timestamps: true,
    underscored: true,
  }
);

module.exports = Event;
