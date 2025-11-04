const mongoose = require('mongoose');


const slotDetails = new mongoose.Schema({
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'doctorDetails',
        required: true
    },  
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'userDetails',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'Not Attended' // or 'Available'
    }
});

const slotDetailsModel = mongoose.model('slotDetails', slotDetails);
module.exports = slotDetailsModel;

