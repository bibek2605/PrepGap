const userModel = require("../models/user.model")
const tokenBlacklistModel = require("../models/blacklist.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "provide username,email,password"
        })
    }

    const isUserAlreadyExist = userModel.findByUsernameOrEmail(username, email)

    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "username or email already exist"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = userModel.create({
        username,
        email,
        password: hash,
    })
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
        message: "user registered successfully",
        user: {
            user: user.username,
            email: user.email
        }
    })
}

async function loginUserController(req, res) {
    const { email, password } = req.body
    const user = userModel.findByEmail(email)
    if (!user) {
        return res.status(400).json({
            message: "invalid email or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "invalid user"
        })
    }
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" })
    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
        message: "user logged in successfully",
        user: {
            user: user.username,
            email: user.email,
        }
    })
}
async function logoutUserController(req, res) {
    const token = req.cookies.token
    if (token) {
        tokenBlacklistModel.add(token)
    }
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
    });
    res.status(200).json({
        message: "logged out successfully"
    })
}
async function getMeController(req, res) {
    const user = userModel.findById(req.user.id)
    res.status(200).json({
        message: "user details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


module.exports = { registerUserController, loginUserController, logoutUserController, getMeController }