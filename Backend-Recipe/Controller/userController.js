const usermodel = require("../models/user")
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken")


const generateHashedPassword = async (password) => {
    const salt = await bcryptjs.genSalt(10)
    return bcryptjs.hash(password, salt)
}

const userReg = async (req, res) => {
    try {
        let input = req.body
        let hashedPassword = await generateHashedPassword(input.password)
        input.password = hashedPassword
        let user = new usermodel(input)
        await user.save()
        res.json({ "status": "success" })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "error occure" })
    }

}

const login = async (req, res) => {
    try {
        let { email, password } = req.body

        // Check if user exists
        const user = await usermodel.findOne({ email: email })
        if (!user) {
            return res.json({ status: "user not found" })
        }

        // Compare password
        const isMatch = await bcryptjs.compare(password, user.password)
        if (!isMatch) {
            return res.json({ status: "Incorrect password" })
        }

        // Generate JWT token
        const token = jwt.sign(
            { email: user.email, id: user._id },
            process.env.JWT_SECRET || "defaultsecret", // fallback if env missing
            { expiresIn: "30d" }
        )

        res.json({ status: "Success", userId: user._id, token: token })

    } catch (error) {
        console.error(error)
        res.status(500).json({ status: "error", message: error.message })
    }
}




module.exports = { userReg,login }