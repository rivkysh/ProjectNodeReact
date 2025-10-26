const User = require("../modulels/UserMoudle")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
    const { username, password, name, email, phone,roles } = req.body

    if (!username || !password || !name || !email || !phone) {
        return res.status(400).json({ massage: "All fileds are requrired" })
    }

    const duplicatUser = await User.findOne({ username: username }).lean()
    if (duplicatUser) {
        return res.status(409).json({ massage: "DuplicatUser" })
    }
    const hashpassword = await bcrypt.hash(password, 10)

    const user = await User.create({ username, password: hashpassword, name, email, phone,roles })

    if (!user) {
        return res.status(400).json({ massage: "registering are failed" })
    }

    res.json({ name: name, username: username })
}



const login = async (req, res) => {
    const { username, password } = req.body
    if (!username || !password) {
        return res.status(400).json({ massage: "All fileds are requrired" })
    }
    const thisUser = await User.findOne({ username: username })
    if (!thisUser || thisUser.active === false) {
        return res.status(401).json({ massage: "Unathorized" })
    }
    const match =  await bcrypt.compare(password, thisUser.password)
    if (!match) {
        return res.status(401).json({ massage: "Unathorized" })
    }
    const userInfo = {
        _id: thisUser._id,
        username: thisUser.username,
        name: thisUser.name,
        role: thisUser.roles,
        email: thisUser.email
    }
    const token = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.json({token,
        user:userInfo
    })
}
module.exports = { register, login }