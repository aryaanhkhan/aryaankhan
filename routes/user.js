const express = require('express');
const router = express.Router();
const User = require('../models/user.js'); 
const wrapAsync = require('../utils/wrapAsync.js'); 
const ExpressError = require('../utils/ExpressError.js'); 
const passport = require('passport');
const { saved } = require('../middleware.js');
const usersController = require('../controller/users.js');

// Signup routes
router.route('/signup')
  .get((req, res) => {
    res.render('users/signup.ejs');
  })
  .post(wrapAsync(usersController.signup));

// Login routes
router.route('/login')
  .get((req, res) => {res.render('users/login.ejs');})
  .post(
    passport.authenticate('local', {
      failureFlash: true,
      failureRedirect: '/login'
    }),
    usersController.login
  );



router.get('/logout', usersController.logout);

module.exports = router;
