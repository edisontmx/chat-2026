import jwt from "jsonwebtoken"

export const generateToken = (userID, res) => {
    const { JWT_SECRET, NODE_ENV } = process.env;
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not conigured")
    }

    const token = jwt.sign({ userID }, JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, //MS
        httpOnly: true, // prevent XSS attacks: cross-site scripting
        saneSite: "strict", //CSRF attacks
        secure: NODE_ENV !== "development",
        path: "/",
    })

    return token;
}