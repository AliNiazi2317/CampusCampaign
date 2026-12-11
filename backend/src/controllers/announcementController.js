
const { Announcement } = require("../models");

const getAnnouncements = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      20,
      Math.max(1, parseInt(req.query.limit, 10) || 5)
    );

    const offset = (page - 1) * limit;

    const allowedSortFields = [
      "title",
      "priority",
      "publishedAt",
      "createdAt",
    ];

    const sortBy = allowedSortFields.includes(req.query.sortBy)
      ? req.query.sortBy
      : "createdAt";

    const sortOrder =
      req.query.sortOrder?.toUpperCase() === "ASC" ? "ASC" : "DESC";

    const { count, rows } = await Announcement.findAndCountAll({
      limit,
      offset,
      order: [[sortBy, sortOrder]],
    });

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        totalRecords: count,
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        pageSize: limit,
      },
      sorting: {
        sortBy,
        sortOrder,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnnouncements };
