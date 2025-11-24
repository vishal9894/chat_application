const User = require("../models/userModel");

const handlesignup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const ismatch = User.findOne({ email });

        if (!ismatch) {
            res.status(400).json({ message: " user alredy exist" })
        }

        const user = await User({ email, password, name });

        res.status(200).json({ message: "user signup sucessfully", user })

    } catch (error) {
        console.log(error);

    }
}

module.exports = { handlesignup }