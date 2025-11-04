const express = require('express');
const doctorDetailsModel = require('../Model/docterdetails.js');
const slotDetailsModel = require('../Model/slotdetails.js');


const getSlots = async (req,res) => {
    const { doctorId } = req.params;
    console.log("hello");
    if (!doctorId) {
        return res.status(400).json({ message: "Doctor ID is required" });
    }

    const slots = await slotDetailsModel.find({ doctorId }).populate('userId', 'name email');

    return res.status(200).json(slots);
}


const updateSlotStatus = async (req, res) => {
    const { slotId, status } = req.body;

    if (!slotId || !status) {
        return res.status(400).json({ message: "Please provide slot ID and status" });
    }

    const updatedSlot = await slotDetailsModel.findByIdAndUpdate(slotId, { status }, { new: true });

    if (!updatedSlot) {
        return res.status(404).json({ message: "Slot not found" });
    }

    return res.status(200).json({ message: "Slot status updated successfully", updatedSlot });
}


module.exports = {getSlots, updateSlotStatus};