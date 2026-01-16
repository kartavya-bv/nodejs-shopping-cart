require('dotenv').config();
const Product = require('../models/products');
const Cart = require('../models/cart');
const nodeMailer = require('nodemailer');

exports.add_to_cart = async (req, res, next) => {
  var productId = req.params.id;
  var cart = new Cart(req.session.cart ? req.session.cart : {items : {}});
  const product = await Product.findById(productId);
      if (!product) {
          return res.redirect('/');
      }
      cart.add(product, product.id);
      req.session.cart = cart;
      console.log(req.session.cart);
      res.redirect('/');
};

exports.checkout = (req, res, next) => {
    if (!req.session.cart) {
        return res.redirect('/shopping-cart');
    }

    const cart = new Cart(req.session.cart);
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    const transporter = nodeMailer.createTransport({
        service: 'Gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        subject: 'Order Confirmation',
        text: 'Your order has been successfully placed!'
    };

    stripe.charges.create(
        {
            amount: cart.totalPrice * 100,   // amount in cents
            currency: 'usd',
            source: req.body.stripeToken,
            description: 'Test Charge'
        },
        async function (err, charge) {
            if (err) {
                req.flash('error', err.message);
                return res.redirect('/checkout');
            }

            try {
                const order = new Order({
                    user: req.user,
                    cart: cart,
                    address: req.body.address,
                    name: req.body.name,
                    paymentId: charge.id
                });

                await order.save();
                transporter.sendMail(mailOptions, function (error, info) {
                    if (error) {
                        console.log(error);
                    } else {
                        console.log('Email sent: ' + info.response);
                    }
                });
                req.flash('success', 'Payment successful!');
                req.session.cart = null;
                return res.redirect('/');
            } catch (error) {
                console.error(error);
                req.flash('error', 'Could not save order.');
                return res.redirect('/checkout');
            }
        }
    );
}