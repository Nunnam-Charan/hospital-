const mongoose = require('mongoose');


const adminDetailsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "Admin"
    }

});

const adminDetailsModel = mongoose.model('admindetails', adminDetailsSchema);
module.exports = adminDetailsModel;