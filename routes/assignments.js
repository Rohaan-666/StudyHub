var express = require('express');
var router = express.Router();

var Assignment = require('../models/Assignment');

// GET new assignment form
router.get('/new', function(req, res, next) {
  res.render('new-assignment', {
    title: 'Add Assignment'
  });
});

// GET delete confirmation page
router.get('/:id/delete', function(req, res, next) {
  Assignment.findById(req.params.id)
    .then(function(assignment) {
      if (!assignment) {
        return res.status(404).send('Assignment not found');
      }

      res.render('delete-confirmation', {
        title: 'Delete Assignment',
        assignment: assignment
      });
    })
    .catch(function(err) {
      next(err);
    });
});

// POST delete assignment
router.post('/:id/delete', function(req, res, next) {
  Assignment.findByIdAndDelete(req.params.id)
    .then(function(assignment) {
      if (!assignment) {
        return res.status(404).send('Assignment not found');
      }

      res.redirect('/assignments');
    })
    .catch(function(err) {
      next(err);
    });
});

// GET edit assignment form
router.get('/:id/edit', function(req, res, next) {
  Assignment.findById(req.params.id)
    .then(function(assignment) {
      if (!assignment) {
        return res.status(404).send('Assignment not found');
      }

      res.render('edit-assignment', {
        title: 'Edit Assignment',
        assignment: assignment
      });
    })
    .catch(function(err) {
      next(err);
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

// POST update assignment
router.post('/:id', function(req, res, next) {
  Assignment.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    course: req.body.course,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status
  }, {
    runValidators: true
  })
    .then(function(assignment) {
      if (!assignment) {
        return res.status(404).send('Assignment not found');
      }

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