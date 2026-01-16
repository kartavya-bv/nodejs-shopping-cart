module.exports = function (req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    req.session.oldUrl = req.originalUrl;
    console.log("Saved oldUrl:", req.session.oldUrl);
    res.redirect('/user/signin');
};