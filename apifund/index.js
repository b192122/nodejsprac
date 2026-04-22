const express = require('express');
const { asyncWrapProviders } = require('node:async_hooks');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());


//database connect

//scheme 
//const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://pubgproipl:Noel%402122@cluster0.t2y6j.mongodb.net/kings")
  .then(() => console.log("Connected"))
  .catch(err => console.log(err));
//schema

const productSchema  = mongoose.Schema({
    name :{
        type:String,
        required:[true," Name is mandatory"]
    },
    price:{
        type:Number,
        required:[true,"Price is mandatory"],
        min:1
    },
    quantity:{
        type:Number,
        required:[true,"quantity is mandatory"]
    },
    category:{
        type:String,
        enum:["clothing","electronics","household"]
    }
},{timestamps:true});

//model 

const productModel = mongoose.model("products",productSchema);




app.get("/products",(req,res)=>{
    console.log("get request incoming");
    res.send({message:"get request success"});
})

app.get("/user/:id",(req,res)=>{ xzvfnf45f445
    console.log(req.params.id);
    res.send({message:"user response"})
})

app.get("/testing/:id",middleman,(req,res)=>{
    
    res.send({message:"Ok permit"})
})


function middleman(req,res,next){
if(req.params.id<10){
    res.send({message:"you are blocked"})
}
else{
    next()
}
}

app.post("/products",(req,res)=>{
    let product = req.body;
productModel.create(product)
.then((document)=>{
res.send({data:document,message:"Created"});
})
.catch((err)=>{
    console.log(err);
    res.send({message:"error some"});
})
})

//    console.log(req.body);
//let  product=" "
    //req.on("data",(chunk)=>{
    //    product+=chunk;
    //})
    //req.on("end",()=>{
   //     console.log(JSON.parse(product));
    //})
    //res.send({message: "post working"})

app.delete("/products/id",(req,res)=>{
    console.log(req.params.id);
    res.send({message:"deleted succesful"});
})
app.put("/products/id",(req,res)=>{
    console.log(req.params.id);
    console.log(req.body);
    res.send({message:"put succesful"});
})
app.listen(8000,()=>{
    console.log("Server up and running");
})