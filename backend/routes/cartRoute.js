import express from "express";
import { addItemToCart, removeItemFromCart, getUserCartData } from "../controllers/cartController.js";
import authMiddlewere from "../middleware/auth.js";

const cartRouter = express.Router();

cartRouter.post("/add-item", authMiddlewere, addItemToCart);
cartRouter.post("/add", authMiddlewere, addItemToCart);
cartRouter.post("/remove-item", authMiddlewere, removeItemFromCart);
cartRouter.post("/remove", authMiddlewere, removeItemFromCart);
cartRouter.get("/get-cart-data", authMiddlewere, getUserCartData);
cartRouter.post("/get", authMiddlewere, getUserCartData);

export default cartRouter;
