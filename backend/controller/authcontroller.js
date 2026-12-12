const User = require("../model/user");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            age: Number(age)
        });

        res.status(201).json({
            success: true,
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};

module.exports = { register };