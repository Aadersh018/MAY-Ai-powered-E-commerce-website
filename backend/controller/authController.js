import User from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";

export const register = async(req, res)=>{
  try{
      const {name, email, password} = req.body;
      let existingUser = await User.findOne({email })
      if(existingUser){
        return res.status(400).json({message:"User already exists"})
      }
      if(!validator.isEmail(email)){
        return res.status(400).json({message:"Invalid email"})
      }
      if(password.length < 8){
        return res.status(400).json({message:"Password must be at least 8 characters"})
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      const user = await User.create({
        name,
        email,
        password: hashedPassword
      })
      let token = await genToken(user._id)
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7*24*60*60*1000
      })
      return res.status(201).json({message:"User registered successfully", user})

  }catch(error){
    console.log("Signup error", error)
    res.status(500).json({message:"Internal server error"})
  }
}

export const login = async(req, res)=>{
  try{
    let {email, password} = req.body;
    let user = await User.findOne({email})
    if(!user){
      return res.status(404).json({message:"User not found"})
    }
    let isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
      return res.status(400).json({message:"Invalid credentials"})
    }
    let token = await genToken(user._id)
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7*24*60*60*1000
      })
    return res.status(200).json({message:"Login successful", user})
  }catch{
    console.log("Login error", error)
    res.status(500).json({message:"Internal server error"})
  }
}

export const logout = async(req, res)=>{
  try{
    res.clearCookie("token")
    return res.status(200).json({message:"Logout successful"})
  }catch(error){
    console.log("Logout error", error)
    res.status(500).json({message:"Internal server error"})
  }
}

export const googleLogin = async(req, res)=>{
  try{
    let {name, email} = req.body;
    let user = await User.findOne({email})
    if(!user){
      user = await User.create({
        name,
        email
      })
    }
    
    let token = await genToken(user._id)
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7*24*60*60*1000
      })
    return res.status(200).json({message:"Login successful", user})
  }catch(error){
    console.log("Google login error", error)
    res.status(500).json({message:"Internal server error"})
  }
}