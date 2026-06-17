use("ecommerce");

// filter by field
// db.products.find({ "name": "Mechanical Keyboard" });
// db.products.find({ category: 'Electronics' });

// comparision operators
// db.products.find({ price: { $gt: 1000 } });
// db.products.find({ price: { $gte: 1000, $lte: 50000 } })

//logical operators
// db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] });

//Select Specific Fields)
// db.products.find({}, { name: 1, price: 1, _id: 0 });

//sorting and limiting
db.products.find().sort({ price: -1 }).skip(1).limit(1)

// in pagination you add query like
// page 1
// db.products.find().sort({ price: -1 }).skip(0).limit(10)
// page 2
// db.products.find().sort({ price: -1 }).skip(10).limit(10)
// ....page N