const slotDetailsModel = require('../Model/slotdetails');


const bookSlot = async (req, res) => {
    const { doctorId, userId, date, time } = req.body;

    if (!doctorId || !userId || !date || !time) {
        return res.status(400).json({ message: "Please fill all the fields" });
    }

    const checkSlot = await slotDetailsModel.findOne({ doctorId, date, time });
    if (checkSlot) {
        return res.status(400).json({ message: "Slot already booked" });
    }

    if (new Date(date) < new Date()) {
        return res.status(400).json({ message: "Cannot book a slot in the past" });
    }

    const newSlot = new slotDetailsModel({ doctorId, userId, date, time });
    await newSlot.save();

    return res.status(200).json({ message: "Slot booked successfully" });
}

const deleteSlot = async (req, res) => {
    const { slotId } = req.params;

    if (!slotId) {
        return res.status(400).json({ message: "Slot ID is required" });
    }

    const deletedSlot = await slotDetailsModel.findByIdAndDelete(slotId);

    if (!deletedSlot) {
        return res.status(404).json({ message: "Slot not found" });
    }

    return res.status(200).json({ message: "Slot deleted successfully" });
}


module.exports = { bookSlot, deleteSlot };