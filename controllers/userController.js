const { error } = require("console");
const User = require("../models/user");
const fs = require("fs");

exports.createUser = async (req, res)=>{
    try{
        const {name, email} = req.body;
        const profilePic = req.file ? req.file.path : null;

        const user = await User.create({name, email, profilePic});
        res.json(user);
    }
    catch(err){
        res.status(500).json({
            error: err.message
        });
    }
}

exports.getUsers = async (req, res) => {
    const users = await User.findAll();
    res.json(users);
}

exports.deleteUser = async (req,res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(400).json({
            error: "User not found!"
        });
        // Delete local file if exists
        if (user.profilePic && user.profilePic.startsWith("uploads/")) {
            fs.unlinkSync(user.profilePic);
        }
        // cloudinary: cloudinary.uploader.destroy(public_id) instead
        await user.destroy();
        res.json({
            message: "User deleted!"
        });
    }
    catch(err){
        res.status(500).json({error: err.message})
    }
};