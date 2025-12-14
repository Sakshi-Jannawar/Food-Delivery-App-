import mongoose from "mongoose";
import dotenv from "dotenv";

// Ensure env vars are loaded from backend/.env regardless of CWD
dotenv.config({ path: new URL("../.env", import.meta.url) });

export const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI;
  const localFallback = "mongodb://127.0.0.1:27017/food_del";

  if (!primaryUri) {
    console.warn("MONGO_URI is not set in backend/.env. Attempting local MongoDB at", localFallback);
  }

  const tryConnect = async (uri, label) => {
    console.log(`Attempting MongoDB connection -> ${label}: ${uri?.startsWith("mongodb+srv") ? "SRV" : "STD"}`);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 7000, // faster feedback
      family: 4, // prefer IPv4 to avoid some DNS issues
    });
    console.log(`DB connected (${label})`);
  };

  try {
    await tryConnect(primaryUri || localFallback, primaryUri ? "PRIMARY" : "LOCAL-FALLBACK");
  } catch (err) {
    // If using SRV or DNS fails, try local fallback
    const code = err?.code || err?.name;
    const isDnsOrSrvIssue =
      /ENOTFOUND|ECONNREFUSED|ESERVFAIL|ENODATA|ENETUNREACH|EAI_AGAIN/i.test(String(code)) ||
      /querySrv/i.test(String(err?.message));

    console.error("DB connection error (PRIMARY):", err?.message || err);

    if (isDnsOrSrvIssue && primaryUri && primaryUri.startsWith("mongodb+srv")) {
      console.log("Falling back to local MongoDB:", localFallback);
      await tryConnect(localFallback, "LOCAL-FALLBACK");
    } else {
      throw err;
    }
  }
};