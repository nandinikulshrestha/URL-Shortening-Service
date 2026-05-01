const express = require("express");
const router = express.Router();
const URL = require("../models/url");

// PATCH route
router.patch("/:shortid", async (req, res) => {
    const shortId = req.params.shortid;

    const updateData = {};

    if (req.body.longUrl) {
        updateData.longUrl = req.body.longUrl;
    }

    if (req.body.accessCount !== undefined) {
        updateData.accessCount = req.body.accessCount;
    }

    const updated = await URL.findOneAndUpdate(
        { shortId },
        updateData,
        { new: true }
    );

    if (!updated) {
        return res.status(404).send("URL not found");
    }

    res.json(updated);
});

module.exports = router;