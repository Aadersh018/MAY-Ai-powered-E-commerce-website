import jwt from "jsonwebtoken";

export const genToken = async (userId) =>{
  try{
    const token = await jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: "1d"});
    return token;
  }catch{
    throw new Error("Error generating token");
  }
  
}