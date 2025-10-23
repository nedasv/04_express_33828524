// Create a new router
const express = require("express");
const router = express.Router();


// Handle the main routes


router.get("/", (req, res) => res.send("Hello World!")); 


router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));
router.get('/contact', (req, res) => res.send ('<h1>Contact Page</h1>\n<h2>Email: nedasvaupsas@gmail.com</h2>'));
// Date route, returns current date in locale specific format
router.get('/date', (req, res) => res.send (new Date().toLocaleString()));


// Export the router object so index.js can access it
module.exports = router;

