const express = require('express');

const router = express.Router();
const { default: mongoose } = require('mongoose');
const {Properties2,Properties}=require('../db/db');
const cloudinary= require("../configs/cloudinary");
const upload=require("../middewares/multer");   
router.get("/", async (req, res) => {
    const filter = req.query.filter || "";

    const properties = await Properties.find({
        $or: [{
            name: {
                "$regex": filter, "$options": "i"
            }
        }, {
            type: {
                "$regex": filter, "$options": "i"   
            }
        }, {
            location: {
                "$regex": filter, "$options": "i"
            }
        }, {
            description: {
                "$regex": filter, "$options": "i"
            }
        }]
    })

    res.json({
        properties: properties.map(property => ({
            name: property.name,
            type: property.type,
            price: property.price,
            location: property.location,
            description: property.description,
            _id: property._id
        }))
    })
})
router.post("/", async (req, res) => {
    const { name, type, price, location, description } = req.body;

    if (!name || !type || !price || !location || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newProperty = new Properties({
        name,
        type,
        price,
        location,
        description
    });

    await newProperty.save();

    res.status(201).json({ message: "Property created successfully" });
});

// Create a new property
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    const { name, type, description, location, price } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Image is required" });
    }

    // Upload image buffer to Cloudinary
    const streamUpload = (buffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "properties" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        stream.end(buffer); // send the buffer to Cloudinary
      });
    };

    const uploadedImage = await streamUpload(req.file.buffer);

    // Save property in MongoDB
    const property = new Properties2({
      name,
      type,
      description,
      location,
      price,
      image: {
        url: uploadedImage.secure_url,
        public_id: uploadedImage.public_id,
      },
    });

    await property.save();
    res.status(201).json(property);
  } catch (err) {
    console.error("Error creating property:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/read", async (req, res) => {
    try {
        const filter = req.query.filter || "";

        const properties = await Properties2.find({
            $or: [
                { name: { "$regex": filter, "$options": "i" } },
                { type: { "$regex": filter, "$options": "i" } },
                { location: { "$regex": filter, "$options": "i" } },
                { description: { "$regex": filter, "$options": "i" } }
            ]
        });

        res.json(properties);
    } catch (error) {
        console.error("Error fetching properties:", error);
        res.status(500).json({ error: "Failed to fetch properties" });
    }
});

module.exports = router;
