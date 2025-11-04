const slotDetailsModel = require('../Model/slotdetails.js');
const doctorDetailsModel = require('../Model/docterdetails');


const getDoctors = async (req, res) => {
    console.log("Fetching doctors");
    const doctors = await doctorDetailsModel.find();
    return res.status(200).json(doctors);
}

const getSlots= async (req, res) => {
    const { userId } = req.params;
    if(!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    const slots = await slotDetailsModel.find({ userId }).populate('doctorId', 'name email specification');

    return res.status(200).json(slots);

    
}



module.exports = {getDoctors,getSlots};