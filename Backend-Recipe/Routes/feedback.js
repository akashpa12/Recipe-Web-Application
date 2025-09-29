const express = require("express")
const router = express.Router()
const feedbackController = require("../Controller/feedback")

router.post("/",feedbackController.theFeedback)

module.exports = router