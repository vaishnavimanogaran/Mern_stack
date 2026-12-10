const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// USER LOGIN
exports.userLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const userData = await User.findOne({ email });

        if (!userData) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            userData.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'In-Correct Password'
            });
        }

        const token = jwt.sign(
            { id: userData._id,
                role: userData.role
             },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, { httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000
        });
        return res.status(200).json({
            message: 'Login successful',
            user:
            {
                id: userData._id,
                email:userData.email,
                role:userData.role
            }
        });

    } catch (err) {
        next(err);
    }
};


// USER SIGNUP
exports.userSignup = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({ email });

        if (user) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        await User.create({
            email,
            password: hashPassword
        });

        return res.status(201).json({
            message: 'User created successfully'
        });

    } catch (err) {
        next(err);
    }
};