
const User = require("./User");
const Society = require("./Society");
const Event = require("./Event");
const Announcement = require("./Announcement");

// One society can organize many events
Society.hasMany(Event, {
  foreignKey: "societyId",
  as: "events",
  onDelete: "SET NULL",
});

Event.belongsTo(Society, {
  foreignKey: "societyId",
  as: "society",
  onDelete: "SET NULL",
});

module.exports = {
  User,
  Society,
  Event,
  Announcement,
};
