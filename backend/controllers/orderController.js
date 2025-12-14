import 'dotenv/config';
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

//placing user order for frontend
const placeOrder = async (req,res) => {

    const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

    try {
        if (!process.env.STRIPE_SECRET_KEY) {
            throw new Error("STRIPE_SECRET_KEY is not set");
        }
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        // Normalize items from frontend (supports `items` or `item`)
        const items = Array.isArray(req.body.items) ? req.body.items : (Array.isArray(req.body.item) ? req.body.item : []);
        if (!items.length) {
            return res.status(400).json({ success: false, message: "No items provided for order" });
        }

        // Validate and sanitize items for Stripe
        const sanitizedItems = items
          .map((it) => {
            const name = typeof it?.name === 'string' && it.name.trim() ? it.name.trim() : undefined;
            const priceNumber = Number(it?.price);
            const quantityNumber = Number(it?.quantity) > 0 ? Math.floor(Number(it.quantity)) : 1;
            if (!name || !Number.isFinite(priceNumber) || priceNumber <= 0) return null;
            const unitAmount = Math.max(1, Math.round(priceNumber * 100));
            return { name, unitAmount, quantity: quantityNumber };
          })
          .filter(Boolean);

        if (!sanitizedItems.length) {
          return res.status(400).json({ success: false, message: "Invalid items: each item must have a valid name, price > 0, and quantity" });
        }

        const newOrder = new orderModel({
            userId:req.body.userId,
            items: items,
            amount:req.body.amount,
            address:req.body.address
        })
        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}});

        const line_item = sanitizedItems.map((item)=>({
            price_data:{
                currency:"inr",
                product_data:{
                    name:item.name
                },
                unit_amount: item.unitAmount
            },
            quantity:item.quantity
        }))

        line_item.push({
            price_data:{
                currency:"inr",
                product_data:{
                    name:"Delivery charges"
                },
                unit_amount: 200
            },
            quantity:1
        })

        console.log("Creating Stripe session with:", line_item.map(li => ({ name: li.price_data.product_data.name, unit_amount: li.price_data.unit_amount, quantity: li.quantity })));

        const session = await stripe.checkout.sessions.create({
            line_items: line_item,
            mode: 'payment',
            success_url: `${FRONTEND_URL}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${FRONTEND_URL}/verify?success=false&orderId=${newOrder._id}`,
        })

        res.json({success:true,session_url:session.url})

    } catch (error) {
        const stripeMsg = error?.raw?.message || error?.message;
        console.error("placeOrder error:", stripeMsg, error);
        return res.status(400).json({ success: false, message: stripeMsg || "Order placement failed" });
    }
}

const verifyOrder = async (req,res) => {
    const {success,orderId} = req.body;
    try {
        if (success=="true") {
            await orderModel.findByIdAndUpdate(orderId,{payment:true})
            res.json({success:true,message:"paid"})
        }
        else{
            await orderModel.findByIdAndDelete(orderId);
            res.json({success:false,message:"not paid"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

const userOrders = async (req,res) =>{
    try {
        const orders = await orderModel.find({userId:req.body.userId});
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export {placeOrder,verifyOrder,userOrder}