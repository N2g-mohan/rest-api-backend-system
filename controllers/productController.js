import Product from "../models/product.js";

export const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);

        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (err) {

        res.status(500).json({
            message: "Server error",
            error: err.message
        });

    }
}
// get all product

export const getProducts = async (req,res) => {
    try{
        const {search, category} = req.query;
        let filter = {};
        if(search){
            filter.title = {$regex : search, $options : "i"};
        }
        if(category){
            filter.category = category;
        }
        const products = await Product.find(filter).sort({createdAt : -1});
        res.json(products);
    }catch(err){
        res.status(500).json({message:"server error",error});
    }
}

// update product

export const updateProduct = async (req,res) => {
    try{
        const updated = await Product.findByIdAndUpdate(req.params.id,req.body,{new : true});
        res.json({message:"product updated"},updated);
    }catch(err){
        res.status(500).json({message:"server error",error});
    }
}

// delete product

export const deleteProduct = async (req,res) => {
    try{
        const deleted = await Product.findByIdAndDelete(req.params.id);
        res.json({message:"product deleted"},deleted);
    }catch(err){
        res.status(500).json({message:"server error",error});
    }
}