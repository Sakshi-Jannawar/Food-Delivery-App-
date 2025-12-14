import foodModel from "../models/foodModel.js";
import fs from "fs";

const addFood = async (req,res)=> {

    // Validate presence of uploaded file
    if (!req.file) {
        return res.status(400).json({ success: false, message: "Image file is required" });
    }

    const { name, description, price, category } = req.body;

    // Basic payload validation
    if (!name || !description || !category || price === undefined || price === null || price === "") {
        return res.status(400).json({ success: false, message: "Missing required fields: name, description, price, category" });
    }

    const priceNumber = Number(price);
    if (Number.isNaN(priceNumber)) {
        return res.status(400).json({ success: false, message: "Price must be a valid number" });
    }

    let image_filename = `${req.file.filename}`

    const food = new foodModel({
        name: name,
        description: description,
        price: priceNumber,
        category: category,
        image: image_filename,
        
    })

    try {
        await food.save();
        return res.json({ success: true, message: "Food added" });
    } catch (error) {
        console.log(error);
        // Clean up uploaded file if DB save fails
        try { fs.unlink(`uploads/${image_filename}`, () => {}); } catch (_) {}
        return res.status(400).json({ success: false, message: error.message, errors: error.errors });
    }
}

//all food list
const listFood = async (req,res)=>{
    try {
        const foods = await foodModel.find({});
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error);
        return res.json({success:false,message:error.message})
        
    }
}

//remove food item
const removeFood = async (req,res)=>{
    try {
        const id =
            (req.body && (req.body.id || req.body._id || req.body.foodId || req.body.itemId)) ||
            req.params?.id ||
            req.query?.id;
        if (!id) {
            // Temporary debug: helps identify payload mismatch during development
            console.warn('RemoveFood missing id. body:', req.body, 'params:', req.params, 'query:', req.query);
            return res.status(400).json({ success: false, message: "Food id is required" });
        }

        const food = await foodModel.findById(id);
        if (!food) {
            return res.status(404).json({ success: false, message: "Food not found" });
        }

        if (food.image) {
            fs.unlink(`uploads/${food.image}`, (err) => {
                if (err && err.code !== 'ENOENT') {
                    console.error('Failed to delete image file', err);
                }
            });
        }

        await foodModel.findByIdAndDelete(id);
        return res.json({success:true,message:"Food removed"})
        
    } catch (error) {
        console.log(error);
        return res.json({success:false,message:error.message})
    }
}

export { addFood , listFood , removeFood}