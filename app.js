const express = require ("express");
const app=express();
const mongoose= require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
const listing = require("./models/listing");
const path=require("path");
const ejsmate=require("ejs-mate");

app.engine("ejs",ejsmate);
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

main().then(()=>{
    console.log("connected db");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
};


app.get('/',(req,res)=>{
    res.send("server working");
});

//  index  route 
app.get('/listings', async(req,res)=>{
    try{
        let all_listings= await listing.find({});
        res.render("../views/listings/index.ejs",{all_listings});
    }catch(err){
        console.log(err);
        res.status(500).send("error fetching listings");
    }
});


//new listing route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})


//new post route
app.post("/listings",async(req,res)=>{
    try{
        let newListing= new listing(req.body);
        console.log(newListing);
        await newListing.save();
        res.redirect("/listings");
    }catch(err){
        console.log(err);
        res.status(500).send("error creating listing");
    }
});

//show route 

app.get('/listings/:id', async (req, res)=>{
    try{
        let {id}=req.params;
        const listingData= await listing.findById(id);
        res.render("listings/show.ejs",{listingData});
     }catch(err){
        console.log(err);
        res.status(500).send("error fetching listings");
     }

});
app.get('/listings/:id/edit', async (req, res)=>{
    try{
        let {id}=req.params;
        const listingData= await listing.findById(id);
        res.render("listings/edit.ejs",{listingData});
     }catch(err){
        console.log(err);
        res.status(500).send("error fetching listings");
     }

}
);

app.post('/listings/:id', async (req, res)=>{
    try{
        let {id}=req.params;
        const listingData= await listing.findByIdAndUpdate(id,req.body,{new:true});
        res.redirect(`/listings/${id}`);
     }catch(err){
        console.log(err);
        res.status(500).send("error updating listing");
     }
});

app.post('/listings/:id/delete', async (req, res)=>{
    try{
        let {id}=req.params;
        await listing.findByIdAndDelete(id);
        res.redirect("/listings");
     }catch(err){
        console.log(err);
        res.status(500).send("error deleting listing");
     }
});





// app.get('/testlisting',async(req,res)=>{
//     let sample_listing= new listing({
//         title:"my new villa",
//         description:"a beautiful villa with 4 bedrooms and a swimming pool",
//         price:500000,
//         location:"delhi",
//         country:"India",
//     });
//     await sample_listing.save();
//     console.log("sample was saved");
//     res.send("listing created");
// });

app.listen(8080,()=>{
    console.log("server start at 8080");
});