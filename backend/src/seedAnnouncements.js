
require("dotenv").config();

const sequelize = require("./config/database");
const { Announcement } = require("./models");

const sampleAnnouncements = [
  {
    title: "Student Orientation Program",
    content: "New students are invited to attend the university orientation program.",
    category: "University Event",
    priority: "high",
    publishedAt: new Date("2026-12-01"),
    status: "published",
  },
  {
    title: "Final Examination Schedule",
    content: "The final examination schedule will be announced by the examination department.",
    category: "Examination",
    priority: "high",
    publishedAt: new Date("2026-12-02"),
    status: "published",
  },
  {
    title: "Library Timing Update",
    content: "The university library will remain open for extended hours.",
    category: "Academic",
    priority: "medium",
    publishedAt: new Date("2026-12-03"),
    status: "published",
  },
  {
    title: "Sports Week Registration",
    content: "Students can register for different sports competitions.",
    category: "Sports",
    priority: "medium",
    publishedAt: new Date("2026-12-04"),
    status: "published",
  },
  {
    title: "Scholarship Application Notice",
    content: "Eligible students are encouraged to apply for available scholarships.",
    category: "Scholarship",
    priority: "high",
    publishedAt: new Date("2026-12-05"),
    status: "published",
  },
  {
    title: "Programming Workshop",
    content: "Join the programming workshop to improve your practical skills.",
    category: "Workshop",
    priority: "medium",
    publishedAt: new Date("2026-12-06"),
    status: "published",
  },
  {
    title: "Society Membership Drive",
    content: "Students can join their favorite university societies.",
    category: "Societies",
    priority: "low",
    publishedAt: new Date("2026-12-07"),
    status: "published",
  },
  {
    title: "Campus Cleanliness Campaign",
    content: "Participate in the campus cleanliness awareness campaign.",
    category: "Campaign",
    priority: "low",
    publishedAt: new Date("2026-12-08"),
    status: "published",
  },
  {
    title: "Guest Lecture Announcement",
    content: "A special guest lecture will be organized for university students.",
    category: "Academic",
    priority: "medium",
    publishedAt: new Date("2026-12-09"),
    status: "published",
  },
  {
    title: "Fee Submission Reminder",
    content: "Students are advised to submit their semester fees before the deadline.",
    category: "Notice",
    priority: "high",
    publishedAt: new Date("2026-12-10"),
    status: "published",
  },
  {
    title: "Career Counseling Session",
    content: "Attend a career counseling session to explore professional opportunities.",
    category: "Career",
    priority: "medium",
    publishedAt: new Date("2026-12-11"),
    status: "published",
  },
  {
    title: "Winter Break Notice",
    content: "Students will be informed about the winter break schedule.",
    category: "General",
    priority: "low",
    publishedAt: new Date("2026-12-12"),
    status: "published",
  },
];

const seedAnnouncements = async () => {
  try {
    await sequelize.authenticate();

    await Announcement.bulkCreate(sampleAnnouncements);

    console.log("12 Sample Announcements Added Successfully!");
  } catch (error) {
    console.error("Seeding Error:", error.message);
  } finally {
    await sequelize.close();
  }
};

seedAnnouncements();
