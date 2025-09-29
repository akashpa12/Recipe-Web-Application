const express = require("express")
const router = express.Router()
const blogController = require ("../Controller/blogController")

router.post("/",blogController.addBlog)
router.get("/",blogController.viewBlog)

module.exports = router