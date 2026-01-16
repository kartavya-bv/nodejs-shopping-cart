var express = require('express');
var router = express.Router();
var Product = require('../models/products');
var Cart = require('../models/cart');
const ProductController = require('../controllers/products');
const CartController = require('../controllers/cart');

/* GET home page. */
router.get('/', ProductController.get_all_products);

router.get('/add-to-cart/:id', CartController.add_to_cart);

router.get('/shopping-cart', function(req, res, next) {
    if (!req.session.cart) {
        return res.render('shop/shopping-cart', { products: null });
    }
    var cart = new Cart(req.session.cart);
    res.render('shop/shopping-cart', { products: cart.generateArray(), totalPrice: cart.totalPrice });
});
router.get('/checkout', isLoggedIn, function(req, res, next) {
    if (!req.session.cart) {
        return res.redirect('/shopping-cart');
    }
    var cart = new Cart(req.session.cart);
    var errMsg = req.flash('error')[0];
    res.render('shop/checkout', { total: cart.totalPrice, errMsg: errMsg, noError: !errMsg });
});

router.post('/checkout', isLoggedIn, CartController.checkout);

router.get('/reduce/:id', function(req, res, next) {
    var productId = req.params.id;
    var cart = new Cart(req.session.cart ? req.session.cart : {items : {}});
    cart.reduceByOne(productId);
    req.session.cart = cart;
    res.redirect('/shopping-cart');
});

router.get('/download/pdf', ProductController.download_products_pdf);

module.exports = router;

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    req.session.oldUrl = req.originalUrl;
    console.log("Old URL - " + req.session.oldUrl);
    res.redirect('/user/signin');
}