const mongoose=require("mongoose");
const schema=mongoose.Schema;

const listingSchema=new schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,    
        required:true
    },
    location:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:"no_imgres.png",
        set:(v)=>v===""?"no_imgres.png" : v,
    },
    country:{
        type:String,
        required:true
    }
});

const listingModel=mongoose.model("listing",listingSchema);

module.exports=listingModel;