const express=require('express');
const {authMiddleware, authorizationRole}=require('../Middleware/index.js');
const Router=express.Router();
const authController=require('../Controller/authController.js');
const adminController=require('../Controller/adminController.js');
const doctorController=require('../Controller/doctorController.js');
const userController=require('../Controller/userController.js');
const slotController=require('../Controller/slotController.js');

Router.post('/login', authController.login);
Router.post('/register',authController.register);

//Admin Routes
Router.get('/admin/getUser', authMiddleware, authorizationRole('Admin'), adminController.getUsers);
Router.get('/admin/getDoctors', authMiddleware, authorizationRole('Admin','name'), adminController.getDoctors);
Router.get('/admin/getSlots', authMiddleware, authorizationRole('Admin'), adminController.getAllSlots);
Router.delete('/admin/deleteDoctor/:doctorId', authMiddleware, authorizationRole('Admin'), adminController.deleteDoctor);
Router.delete('/admin/deleteUser/:userId', authMiddleware, authorizationRole('Admin'), adminController.deleteUser);
Router.post('/admin/registerDoctor', authMiddleware, authorizationRole('Admin'), adminController.registerDoctor);

//Doctor Routes
Router.get('/doctor/getSlots/:doctorId', authMiddleware, authorizationRole('Doctor'), doctorController.getSlots);
Router.post('/doctor/updateSlotStatus', authMiddleware, authorizationRole('Doctor'), doctorController.updateSlotStatus);
Router.delete('/doctor/deleteSlot/:slotId', authMiddleware, authorizationRole('Doctor'), slotController.deleteSlot);
// User Routes
Router.get('/user/getSlots/:userId', authMiddleware, userController.getSlots);
Router.get('/user/getDoctors', authMiddleware, userController.getDoctors);
Router.post('/user/bookSlot', authMiddleware, slotController.bookSlot);
Router.delete('/user/deleteSlot/:slotId', authMiddleware, slotController.deleteSlot);
Router.delete('/')
module.exports= Router;


