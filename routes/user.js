var express = require('express');
var router = express.Router();
var csrf = require('csurf');
var passport = require('passport');
const { body, validationResult } = require('express-validator');
var Order = require('../models/order');
var Cart = require('../models/cart');

var csrfProtection = csrf();
router.use(csrfProtection);

router.get('/profile', async function (req, res, next) {
  try {
    const orders = await Order.find({ user: req.user }).lean();

    orders.forEach(order => {
      const cart = new Cart(order.cart);
      order.items = cart.generateArray();
    });

    res.render('user/profile', { orders });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error!');
  }
});

router.get('/logout', isLoggedIn , function(req, res, next) {
    req.logout(function(err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});

router.use('/', isNotLoggedIn, function(req, res, next) {
    next();
});

router.get('/signup', function(req, res, next) {
  var messages = req.flash('message');
  res.render('user/signup', { 
    csrfToken: req.csrfToken(), 
    messages: messages, 
    hasErrors: messages.length > 0 
  });
});

router.post(
  '/signup',
  [
    body('email')
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Invalid email'),

    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 4 }).withMessage('Password must be at least 4 characters'),
  ],

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const messages = errors.array().map(err => err.msg);
      req.flash('message', messages);
      return res.redirect('/user/signup');
    }

    next(); // continue to passport
  },

  passport.authenticate('local-signup', {
    failureRedirect: '/signup',
    failureFlash: true
  }), function(req, res, next) {
    if (req.session.oldUrl) {
        var oldUrl = req.session.oldUrl;
        req.session.oldUrl = null;
        res.redirect(oldUrl);
    } else {
        res.redirect('/user/profile');
    }
  }
);

router.get('/signin', function(req, res, next) {
  var messages = req.flash('message');
  res.render('user/signin', { 
    csrfToken: req.csrfToken(), 
    messages: messages, 
    hasErrors: messages.length > 0 
  });
});

router.post('/signin',
  passport.authenticate('local-signin', {
    failureRedirect: '/user/signin',
    failureFlash: true
  }), function(req, res, next) {
    console.log("Old URL in signin post - " + req.session.oldUrl);
    if (req.session.oldUrl) {
        var oldUrl = req.session.oldUrl;
        req.session.oldUrl = null;
        res.redirect(oldUrl);
    } else {
        res.redirect('/user/profile');
    }
  }
);

module.exports = router;

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/');
}

function isNotLoggedIn(req, res, next) {
    if (!req.isAuthenticated()) {
        return next();
    }
    res.redirect('/');
}