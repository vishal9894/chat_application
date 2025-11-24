const { handlesignup } = require("../controller/userController");

const express = require("express").Router

const routes = express();


routes.post ("/signup" , handlesignup);

module.exports = routes