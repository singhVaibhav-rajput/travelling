const mongoose = require("mongoose");
const initData=require("./data");
const listing = require("../models/listing");
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
const {imageUrls}=require("./image");


main().then(()=>{
    console.log("connected db");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
};

const initdb=async()=>{
    await listing.deleteMany({});
    const dataWithImages = initData.data.map((item, index) => ({
    ...item,
    image: imageUrls[index]
  }));
    await listing.insertMany(dataWithImages);
    console.log("db initialized with sample data");
}
initdb();