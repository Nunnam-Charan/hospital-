const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const Router = require('./Router/router');

const app=express();

app.use(express.json());
app.use(cors());

const dburl="mongodb+srv://charanchowdarynunnam:1qbgadzDfvBzKQqG@cluster0.kgkyqyl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(dburl)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));
app.use('/api', Router);

app.listen(5000, ()=>{
    console.log("Server is running on port 5000");
});

