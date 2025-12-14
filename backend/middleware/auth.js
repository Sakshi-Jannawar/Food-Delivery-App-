import jwt from "jsonwebtoken";

const authMiddlewere = (req,res,next) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    const headerToken = authHeader ? (authHeader.startsWith("Bearer ") ? authHeader.substring(7) : authHeader) : null;
    const altHeaderToken = req.headers["token"];
    const bodyToken = req.body && req.body.token;
    const token = headerToken || altHeaderToken || bodyToken;
    if (!token) {
        return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
    }
    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
    }
}

export default authMiddlewere;