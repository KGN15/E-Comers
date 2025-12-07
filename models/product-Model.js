const mongosee = require('mongoose');

const productSchema = new mongosee.Schema({
    product: String,
    imgaige: String,
    Name:String,
    price: Number,
    discaut: Number,
    bgcolor: String,
    penelColor: String,
    textColor: String
})

module.exports = mongosee.model('product', productSchema);

