const mongoose = require("mongoose");
const Task = require("../models/Task");

const permittedFields = [
  "title",
  "description",
  "status",
  "priority",
  "dueDate",
  "assignee",
];

const parseTaskInput = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object." };
  }

  const unsupportedFields = Object.keys(body).filter(
    (field) => !permittedFields.includes(field)
  );

  if (unsupportedFields.length > 0) {
    return {
      error: `Unsupported field(s): ${unsupportedFields.join(", ")}.`,
    };
  }

  const data = {};
  for (const field of permittedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  return { data };
};

const sendError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ success: false, message: error.message });
  }

  console.error("Task API error:", error);
  return res
    .status(500)
    .json({ success: false, message: "An unexpected server error occurred." });
};

const validateTaskId = (id, res) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    res.status(400).json({ success: false, message: "Invalid task ID." });
    return false;
  }

  return true;
};

const getTasks = async (req, res) => {
  try {
    const filter = {};

    for (const field of ["status", "priority"]) {
      const value = req.query[field];
      if (value === undefined) {
        continue;
      }

      if (typeof value !== "string") {
        return res.status(400).json({
          success: false,
          message: `${field} must be a single string value.`,
        });
      }

      const allowedValues = Task.schema.path(field).enumValues;
      if (!allowedValues.includes(value)) {
        return res.status(400).json({
          success: false,
          message: `${field} must be one of: ${allowedValues.join(", ")}.`,
        });
      }

      filter[field] = value;
    }

    if (req.query.q !== undefined) {
      if (typeof req.query.q !== "string") {
        return res.status(400).json({
          success: false,
          message: "q must be a single string value.",
        });
      }

      const query = req.query.q.trim();
      if (query) {
        const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        filter.$or = [
          { title: { $regex: escapedQuery, $options: "i" } },
          { description: { $regex: escapedQuery, $options: "i" } },
        ];
      }
    }

    const tasks = await Task.find(filter);
    return res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    return sendError(res, error);
  }
};

const getTaskById = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) {
    return;
  }

  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return sendError(res, error);
  }
};

const createTask = async (req, res) => {
  const input = parseTaskInput(req.body);
  if (input.error) {
    return res.status(400).json({ success: false, message: input.error });
  }

  try {
    const task = await new Task(input.data).save();
    return res.status(201).json({ success: true, data: task });
  } catch (error) {
    return sendError(res, error);
  }
};

const updateTask = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) {
    return;
  }

  const input = parseTaskInput(req.body);
  if (input.error) {
    return res.status(400).json({ success: false, message: input.error });
  }

  if (Object.keys(input.data).length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "At least one task field is required." });
  }

  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: input.data },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return sendError(res, error);
  }
};

const deleteTask = async (req, res) => {
  if (!validateTaskId(req.params.id, res)) {
    return;
  }

  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (error) {
    return sendError(res, error);
  }
};

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
