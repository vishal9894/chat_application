const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    avatar: {
        type: String
    }
}, { timeStemp: true })

const User = mongoose.model("user" , userSchema);

module.exports = User;