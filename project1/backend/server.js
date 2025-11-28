import express from  'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import Product from './models/product.model.js'
import mongoose from 'mongoose'
const app=express()

dotenv.config()
app.get("/",(req,res)=>{
    res.send("server is ready")
})

app.use(express.json())
app.post("/api/products",async(req,res)=>{
    const product=req.body;
    if(!product.name || !product.price || !product.image){
        return res.status(400).json({success:false,message:"Please provide all fields"})
    }
    const newProduct=new Product(product)
    try{
        await newProduct.save()
        res.status(201).json({success:true,data:newProduct})
    }
    catch(error){
        console.error("Error in creating product")
        res.status(500).json({success:false,message:"server error"})
    }
})

app.delete("/api/product/:id",async(req,res)=>{
    const{id}=req.params
    try{
        await Product.findByIdAndDelete(id);
        res.status(200).json({success:true, message:"product deleted"})
    }
    catch(error){
        console.error("Error in deleting product")
        res.status(500).json({success:false,message:"server error"})
    }
})
app.get("/api/getProducts",async(req,res)=>{
    try{
        const products=await Product.find({})
        res.status(200).json({success:true,data:products})
    }
    catch(error){
        console.log("error in fetching products")
        res.status(500).json({success:false,message:"server error"})
        
    }
})

app.put("/api/update/:id",async(req,res)=>{
    const{id}=req.params
    const product=req.body
    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success:false,message:"invalid prodcut id"})
    }
    try{
         const updated=await Product.findByIdAndUpdate(id,product,{new:true})
         res.status(200).json({success:true,data:updated})
    }catch(error){
        console.log("error in fetching products")
        res.status(500).json({success:false,message:"server error"})
    }
})
console.log(process.env.MONGO_URI)
app.listen(5000,()=>{
    connectDB();
    console.log("Server started at http://localhost:5000")
})

