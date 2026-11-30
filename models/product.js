const Cart = require('./cart');

module.exports = class Product {

    constructor(id, title, imageUrl, description, price) {
        this.id = id;
        this.title = title;
        this.imageUrl = imageUrl;
        this.description = description;
        this.price = price;
    }

    // Insert new product
    save() {
        return 
    }

    // Update existing product
    update() {
        return 
    }

    // Fetch all products
    static fetchAll() {
        return
    }

    // Find product by ID
    static findById(id) {
        return 
    }

    // Delete product by ID
    static deleteById(id) {
        return 
    }
};
