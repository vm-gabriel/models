const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// VIEW ALL STUDENTS
router.get('/', async (req, res) => {
  const students = await Student.find();
  res.render('index', { students });
});

// SHOW CREATE FORM
router.get('/create', (req, res) => {
  res.render('create');
});

// ADD STUDENT
router.post('/create', async (req, res) => {
  await Student.create(req.body);
  res.redirect('/');
});

// VIEW SINGLE STUDENT
router.get('/show/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render('show', { student });
});

// SHOW EDIT FORM
router.get('/edit/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render('edit', { student });
});

// UPDATE STUDENT (POST)
router.post('/edit/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/');
});

// DELETE STUDENT (POST)
router.post('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

module.exports = router;
