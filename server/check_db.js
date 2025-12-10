const mongoose = require('mongoose');
const Log = require('./models/Log');
const User = require('./models/User');
require('dotenv').config();

const check = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/aquaflow_db');
        console.log('Connected to DB');
        
        const users = await User.find({});
        users.forEach(u => console.log(`U|${u.email}|${u._id}`));
        
        const logs = await Log.find({});
        logs.forEach(l => console.log(`L|${l.amount}|${l.user}`));
        
        mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
};

check();
