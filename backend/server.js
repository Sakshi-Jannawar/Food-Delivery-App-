import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import userRoute from './routes/userRoute.js';
import 'dotenv/config' 
import cartRouter from './routes/cartRoute.js';
import foodModel from './models/foodModel.js';
import { seedFood } from './data/seedFood.js';
import orderRouter from './routes/orderRoute.js';



//app config
const app = express();
// Load environment variables
dotenv.config();
const port = process.env.PORT || 4000;

// Resolve __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middlewares
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// Serve images statically
app.use('/images', express.static(uploadsDir));
// Also serve from backend/assets if present (fallback for existing assets)
const assetsDir = path.join(__dirname, 'assets');
if (fs.existsSync(assetsDir)) {
  app.use('/images', express.static(assetsDir));
}

// db connection (start server only after successful DB connect)
try {
  await connectDB();
  // Seed foods collection with asset items (idempotent by name)
  const existing = await foodModel.find({}, 'name');
  const existingNames = new Set(existing.map(f => (f.name || '').toLowerCase()));
  const toInsert = seedFood.filter(f => !existingNames.has((f.name || '').toLowerCase()));
  if (toInsert.length > 0) {
    await foodModel.insertMany(toInsert);
    console.log(`Seeded ${toInsert.length} food items from assets`);
  }
} catch (err) {
  console.error('Failed to connect to MongoDB. Exiting...', err);
  process.exit(1);
}

//aip endpoints
app.use("/api/food",foodRouter)

app.get("/", (req, res) => {
    res.send("API Working")
})

app.use("/api/user",userRoute)

app.use("/api/cart",cartRouter)

app.use("/api/order",orderRouter)

// Start server
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});

//mongodb+srv://sakshi_jannawar:2409@cluster0.xdnhzxf.mongodb.net/?