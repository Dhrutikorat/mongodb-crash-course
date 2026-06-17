use("ecommerce");

// update price
// db.products.updateOne(
//     { name: "Wireless Mouse" },
//     { $set: { price: 899 } }
// );

// increase the stck price in all products which has this category
// db.products.updateMany(
//     { category: 'Electronics' },
//     { $inc: { stock: 11 } }
// );

// new value push to array
db.products.updateOne(
    { name: "Wireless Mouse" },
    { $push: { tags: "mouse" } }
)