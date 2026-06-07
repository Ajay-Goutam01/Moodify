const User = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Blacklist = require('../models/blacklist.model')

const redis = require('../config/cache.js');


async function register(req, res) {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Username or email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Error registering user'
        });
    }
}

async function login(req, res) {
    const {username, email, password} = req.body;
    const user = await User.findOne({$or: [{username}, {email}]}).select('+password');

    if (!user) {
        return res.status(400).json({message: 'Invalid credentials'});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({message: 'Invalid credentials'});
    }

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'});

    res.cookie('token',token)

    return res.status(200).json({message: 'Logged in successfully', User:{
        id: user._id,
        username: user.username,
        email: user.email,
    }});
}


async function getUser(req, res) {
    const user = await User.findById(req.user.userId)

    res.status(200).json({
        message: 'User fetched successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
    
}

async function logout(req, res) {
    const token = req.cookies.token
    res.clearCookie('token')

    // await Blacklist.create({ token })

   await redis.set(token, Date.now().toString(), 'EX', 3600)

    return res.status(201).json({ message: 'Logged out successfully' })
}



module.exports = {
    register,
    login,
    getUser,
    logout
}