var passport = require('passport');
var User = require('../models/user');
var LocalStrategy = require('passport-local').Strategy;

passport.serializeUser(function(user, done) {
    done(null, user.id);
});

passport.deserializeUser(async function(id, done) {
    try {
        const user = await User.findById(id).lean();
        done(null, user);
    } catch (err) {
        done(err);
    }
});

passport.use('local-signup', new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password',
    passReqToCallback: true
},
async function(req, email, password, done) {
    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return done(null, false, req.flash('message', 'That email is already taken.'));
        }

        // Create new user
        const newUser = new User({
            email: email,
            password: new User().generateHash(password)
        });

        await newUser.save();
        return done(null, newUser);

    } catch (err) {
        return done(err);
    }
}));

passport.use('local-signin',new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password',
    passReqToCallback: true
},
async function(req, email, password, done) {
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return done(null, false, req.flash('message', 'No user found.'));
        }

        if (!user.validPassword(password)) {
            return done(null, false, req.flash('message', 'Wrong password.'));
        }

        return done(null, user);

    } catch (err) {
        return done(err);
    }
}));