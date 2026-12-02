const getDb = require('../util/db').getDb;
const mongodb = require('mongodb');

module.exports = class Product {

    constructor( title, imageUrl, price, description) {
        this.title = title;
        this.imageUrl = imageUrl;
        this.description = description;
        this.price = price;
    }

    // Insert new product
    save() {
        const db = getDb();
        return db.collection('products').insertOne(this).then(result => {
            console.log('Product inserted', result);
        })
        .catch(err => {
            console.log(err);
        });
    }

    // Update existing product
    update() {
        const db = getDb();
        return db.collection('products').updateOne(
            { _id: this.id },
            { $set: this }
        ).then(result => {
            console.log('Product updated', result);
        }).catch(err => {
            console.log(err);
        });
    }

    // Fetch all products
    static fetchAll() {
        const db = getDb();
        return db.collection('products').find().toArray().then(products => {
            return products;
        }).catch(err => {
            console.log(err);
        });
    }

    // Find product by ID
    static findById(id) {
        const db = getDb();
        return db.collection('products').findOne({ _id: new mongodb.ObjectId(id) }).then(product => {
            console.log('Product found', product);
            return product;
        }).catch(err => {
            console.log(err);
        });
    }

    // Delete product by ID
    static deleteById(id) {
        const db = getDb();
        return db.collection('products').deleteOne({ _id: id }).then(result => {
            console.log('Product deleted', result);
        }).catch(err => {
            console.log(err);
        });
    }
};
