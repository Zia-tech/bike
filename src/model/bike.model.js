
const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema({
    bikeName: {
        type: String,
        required: true,
    },
    brand: {
        type: String,
        required: true,
    },
    modelYear: {
        type: Number,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    mileage: {
        type: String,
        required: true,
    },
    engineCapacity: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        required: true,
    }
});
module.exports= mongoose.model('Bike',bikeSchema);