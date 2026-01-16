const Product = require('../models/products');
const PDFDocument = require('pdfkit');
const fs = require('fs');

exports.get_all_products = async (req, res, next) => {
  try {
    var successMsg = req.flash('success')[0];
    const docs = await Product.find().lean();
    res.render('shop/index', { title: 'Shopping Cart', products: docs, successMsg: successMsg, noMsg: !successMsg });
  } catch (err) {
    console.log(err);
  }
}

exports.download_products_pdf = async (req, res, next) => {
  try {
    const products = await Product.find().lean();

    const doc = new PDFDocument();
    const filePath = 'products.pdf';
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(25).text('Product List', { align: 'center' });
    doc.moveDown();

    products.forEach(product => {
        console.log(product);
      doc.fontSize(16).text(`Name: ${product.name}`);
      doc.fontSize(14).text(`Price: $${product.price}`);
      doc.moveDown();
    });

    doc.end();

    doc.on('finish', function() {
      res.download(filePath, 'products.pdf', (err) => {
        if (err) {
          console.log(err);
        }
        fs.unlinkSync(filePath);
      });
    });

  } catch (err) {
    console.log(err);
  }
}