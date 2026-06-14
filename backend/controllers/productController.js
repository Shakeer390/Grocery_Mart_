
const Product = require('../models/Product')

exports.addProduct = async (req, res) => {
    try{
        const prdouct = await Product.create(req.body);

        res.status(201).json({message:"Product added successfully", prdouct});
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.getProducts = async (req, res) => {
    try{
        const products = await Product.find({isActive: true});
        res.json({msg:"Products fetched successfully", products});
    }catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.getProductById = async (req, res) => {
    try{
        const product = await Product.findById(req.params.id);
        if(!product) {
            return res.status(404).json({msg:"Product not found"})
        }
        res.json({msg:"Product fetched successfully", product});
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.updateProduct = async (req, res) => {
    try{
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true});
        res.json({msg:"Product updated successfully", product});
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}

exports.deleteProduct = async (req, res) => {
    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        res.json({msg:"Product deleted successfully", product});
    } catch(error){
        res.status(500).json({msg:error.message});
    }
}