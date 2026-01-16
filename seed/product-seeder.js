var Product = require('../models/products');

var mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/shopping-cart');

var products = [
    new Product({
        imageUrl: 'https://images.unsplash.com/photo-1503789146722-cf137a3c0fea?q=80&w=1062&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Wrench',
        description: 'Description for Product 1',
        price: 20
    }),
    new Product({
        imageUrl: 'https://images.unsplash.com/photo-1507126694149-a8685f99aa4f?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Screwdriver',
        description: 'Description for Screwdriver',
        price: 8
    }),
    new Product({
        imageUrl: 'https://plus.unsplash.com/premium_photo-1676901918792-f6e04df8b7b4?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Hammer',
        description: 'Description for Hammer',
        price: 12
    }),
    new Product({
        imageUrl: 'https://images.unsplash.com/photo-1698935958480-1bc0cae28f30?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Taflon Tape',
        description: 'Description for Taflon Tape',
        price: 4
    }),
    new Product({
        imageUrl: 'https://plus.unsplash.com/premium_photo-1721460167354-b55c73c05331?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Drill Machine',
        description: 'Description for Drill Machine',
        price: 80
    }),
    new Product({
        imageUrl: 'https://example.com/image1.jpg',
        title: 'https://plus.unsplash.com/premium_photo-1661577094877-725f859aff3e?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Description for Pipe Socket Set',
        price: 26
    }),
];
var done = 0;
async function seedProducts() {
    for (let i = 0; i < products.length; i++) {
        await products[i].save();
    }
    exit();
}

seedProducts();
function exit(){
    mongoose.disconnect();
}