const docterDetailsModel = require('../Model/docterdetails.js');
const userDetailsModel = require('../Model/userdetails.js');
const slotDetailsModel = require('../Model/slotdetails.js');
const adminDetailsModel = require('../Model/admindetails.js');

const registerDoctor = async (req, res) => {
    const { name, specification, email, password, phone} = req.body;

    
    

    if (!name || !specification || !email || !password || !phone) {
        return res.status(400).json({ message: "Please fill all the fields" });
    }


    const existingUser = await userDetailsModel.findOne({ email: email });
    const existingDoctor = await docterDetailsModel.findOne({ email: email });
    const existingAdmin = await adminDetailsModel.findOne({ email: email });
    if (existingUser || existingDoctor || existingAdmin) {
        return res.status(400).json({ message: "User already exists" });
    }

    const newDoctor = new docterDetailsModel({ name, specification, email, password, phone});
    await newDoctor.save();

    return res.status(200).json({ message: "Doctor registration successful" });
}


const getDoctors = async (req, res) => {
    const doctors = await docterDetailsModel.find();
    return res.status(200).json(doctors);
}

const getUsers = async (req, res) => {
    const users = await userDetailsModel.find();
    return res.status(200).json(users);
}


const getAllSlots = async (req, res) => {
    
    const slots= await slotDetailsModel.find().populate('doctorId', 'name email specification').populate('userId', 'name email');
    return res.status(200).json(slots);
}

const deleteDoctor = async (req, res) => {
    const { doctorId } = req.params;

    if (!doctorId) {
        return res.status(400).json({ message: "Doctor ID is required" });
    }

    const deletedDoctor = await docterDetailsModel.findByIdAndDelete(doctorId);

    if (!deletedDoctor) {
        return res.status(404).json({ message: "Doctor not found" });
    }

    return res.status(200).json({ message: "Doctor deleted successfully" });
}

const deleteUser = async (req, res) => {
    const { userId } = req.params;

    if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
    }

    const deletedUser = await userDetailsModel.findByIdAndDelete(userId);

    if (!deletedUser) {
        return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted successfully" });
}


module.exports = { registerDoctor, getDoctors, getUsers, getAllSlots, deleteDoctor, deleteUser };
