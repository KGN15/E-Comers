const mongosee = require('mongoose');

mongosee.connect('mongodb://localhost:27017/e-commerceDB')

const userSchema = new mongosee.Schema({
    FullName: String,
    email: String,
    pasword: String,
    cart: {
        typeof: Array,
        default: [],
    },
    isAdmin: Boolean,
    Order: {
        typeof: Array,
        default: [],
    },
    contact: Number,
    picthure: String,
})

module.exports = mongosee.model('user', userSchema);