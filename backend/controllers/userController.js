import userModel from "../models/userModel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

//login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const passwordStr = typeof password === 'string' ? password : String(password ?? '');

  try {
    // validate input
    if (!email || !passwordStr) {
      return res.json({ success: false, message: "Email and password are required" });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email" });
    }

    // find user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // compare password
    const isMatch = await bcrypt.compare(passwordStr, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    return res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: "Error" });
  }
}

const createToken = (id) =>{
    return jwt.sign({ id }, process.env.JWT_SECRET)
}

//register user
const registerUser = async (req, res) => {
  const { name, password, email } = req.body
  const passwordStr = typeof password === 'string' ? password : String(password ?? '');

  try {
    // check if user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" })
    }

    // validate user data
    if (!name || !email || !passwordStr) {
      return res.json({ success: false, message: "Name, email and password are required" })
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email" })
    }
    // simple password policy: at least 8 chars
    if (passwordStr.length < 8) {
      return res.json({ success: false, message: "Password must be at least 8 characters" })
    }

    // hash password
    const salt = await bcrypt.genSalt(8)
    const hashedPassword = await bcrypt.hash(passwordStr, salt)

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword
    })

    const user = await newUser.save()
    const token = createToken(user._id)
    return res.json({ success: true, token });

  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "Error" })
  }
}


export {loginUser,registerUser}