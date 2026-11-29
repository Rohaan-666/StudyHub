var express = require('express');
var router = express.Router();

var Assignment = require('../models/Assignment');

// GET new assignment form
router.get('/new', function(req, res, next) {
  res.render('new-assignment', {
    title: 'Add Assignment'
  });
});

// POST new assignment
router.post('/', function(req, res, next) {
  var newAssignment = new Assignment({
    title: req.body.title,
    course: req.body.course,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status
  });

  newAssignment.save()
    .then(function() {
      res.redirect('/assignments');
    })
    .catch(function(err) {
      next(err);
    });
});

// GET assignment directory
router.get('/', function(req, res, next) {
  Assignment.find()
    .sort({ dueDate: 1 })
    .then(function(assignments) {
      res.render('assignments', {
        title: 'Assignment Directory',
        assignments: assignments
      });
    })
    .catch(function(err) {
      next(err);
    });
});

module.exports = router;