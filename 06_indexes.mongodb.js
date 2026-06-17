use("ecommerce")

// db.sales.find();

db.sales.createIndex({ quantity: 1 });

// all indexes
// db.sales.getIndexes();

// explains query performance
// db.products.find({ price: { $gt: 5000 } }).explain("executionStats");