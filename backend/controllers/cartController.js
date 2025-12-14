import userModel from "../models/userModel.js";

// add item to your cart
const addItemToCart = async (req,res) => {
    try {
        const userId = req.body.userId;
        const itemId = String(req.body.itemId);
        const user = await userModel.findById(userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        const cartData = user.cartData || {};
        cartData[itemId] = (cartData[itemId] || 0) + 1;
        await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });
        return res.json({ success: true, message: "Item added to cart" });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Item not added to cart" });
    }
}

// remove item from your cart
const removeItemFromCart = async (req,res) => {
    try {
        const userId = req.body.userId;
        const itemId = String(req.body.itemId);
        const user = await userModel.findById(userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        const cartData = user.cartData || {};
        if (cartData[itemId]) {
            cartData[itemId] = Math.max(0, (cartData[itemId] || 0) - 1);
            if (cartData[itemId] === 0) delete cartData[itemId];
            await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });
        }
        return res.json({ success: true, message: "Item removed from cart" });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Item not removed from cart" });
    }
}

// fetch user cart data
const getUserCartData = async (req,res) => {
    try {
        const userId = req.body.userId;
        const user = await userModel.findById(userId);
        if (!user) return res.json({ success: false, message: "User not found" });
        return res.json({ success: true, data: user.cartData || {} });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Failed to fetch cart" });
    }
}

export {addItemToCart,removeItemFromCart,getUserCartData}