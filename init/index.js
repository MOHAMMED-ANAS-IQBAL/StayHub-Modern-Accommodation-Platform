const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

MONGOOSE_URL = 'mongodb://127.0.0.1:27017/StayHub';

main()
    .then(() => {
        console.log('Database connected successfully')
    })
    .catch((err) => {
        console.log('Database connection error:', err)
    });

async function main(){
    await mongoose.connect(MONGOOSE_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj, owner: "68d849f40cf7f6778ff751cf",
    }));
    await Listing.insertMany(initData.data);
    console.log("Sample listings initialized successfully");
}

initDB();