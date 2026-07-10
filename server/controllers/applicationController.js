const Application = require('../models/Application');

const getApplications = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20, sort = '-createdAt' } = req.query;
    const filter = { user: req.user._id };
    if (status && status !== 'All') filter.status = status;
    if (search) {
      filter.$or = [
        { companyName: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Application.countDocuments(filter);
    const applications = await Application.find(filter).sort(sort).skip(skip).limit(Number(limit));
    res.json({ success: true, count: applications.length, total, page: Number(page), pages: Math.ceil(total / Number(limit)), data: applications });
  } catch (err) { next(err); }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: application });
  } catch (err) { next(err); }
};

const createApplication = async (req, res, next) => {
  try {
    const { companyName, role, jobLink, location, salary, status, appliedDate, notes, source } = req.body;
    if (!companyName || !role) return res.status(400).json({ success: false, message: 'Company name and role are required' });
    const application = await Application.create({ user: req.user._id, companyName, role, jobLink, location, salary, status: status || 'Saved', appliedDate: appliedDate || null, notes, source });
    res.status(201).json({ success: true, data: application });
  } catch (err) { next(err); }
};

const updateApplication = async (req, res, next) => {
  try {
    let application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    const allowedFields = ['companyName', 'role', 'jobLink', 'location', 'salary', 'status', 'appliedDate', 'notes', 'source'];
    allowedFields.forEach((field) => { if (req.body[field] !== undefined) application[field] = req.body[field]; });
    await application.save();
    res.json({ success: true, data: application });
  } catch (err) { next(err); }
};

const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, message: 'Application deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getApplications, getApplicationById, createApplication, updateApplication, deleteApplication };
