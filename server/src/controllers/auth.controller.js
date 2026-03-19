import { normalize } from "path";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcrypt"
export const signup = async (req, res) => {
    const { fullName, email, password } = req.body
    const name = typeof fullName === "string" ? fullName.trim() : ""
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const pass = typeof email === "string" ? email.trim().toLowerCase() : "";
    
    try {
        if (!name || !normalizedEmail || !pass) {
            return res.status(400).json({ message: "please fill all the blanks" })
        }

        if (pass.length < 6) {
            return res.status(400).json({ message: "password must be at least 6 characters long" })
        }

        //validando email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({ message: "Invalid email format" })
        }

        //const user = await User.findOne({email})
        //if(user) return res.status(400).json({message:"the Email already exist"})
        const existing = await User.findOne({email: normalizedEmail})
        if(existing) return res.status(409).json({message: "Email already exists"})
            
        //const salt = await bcrypt.genSalt(10)
        //const hashedPassword = await bcrypt.hash(password, salt)
        const hashedPassword = await bcrypt.hash(pass, 10)

        const newUser = new User({
            fullName: name,
            email: normalizedEmail,
            password: hashedPassword
        })

        if(newUser){
            //antes de la coreccion
            //generateToken(newUser._id, res)
            //await newUser.save()
            
            //despues de la coreccion
            const savedUser = await newUser.save()
            generateToken(savedUser._id, res)
            
            
            return res.status(201).json({
                _id: savedUser._id,
                fullName: savedUser.fullName,
                email: savedUser.email,
                profilePic: savedUser.profilePic,
            })

            //enviar correo de bien venida al usuario
        }else{
            res.status(400).json({message:"Invlid user data"})
        }
    } catch (error) {
        //console.log("Error en signup controller: ", error)
        //res.status(500).json({message: "Internal server error"})
        console.error("Error in signup controller: ", error)
        if (error?.code === 11000 && (error.keyPatern?.email || error.keyValue?.email)) {
            return res.status(409).json({message: "Email already exists"})
        }
        return res.status(500).json({message: "Internal server error"})
    }

}

