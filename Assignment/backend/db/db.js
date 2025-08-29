// db/db.js (example)
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/properties", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));


const propertySchema = new mongoose.Schema({
  name: String,
  type: String,
  price: Number,
  location: String,
  description: String,
});
const propertySchema2= new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    url: {
      type: String,
      required: true, // Cloudinary URL
    },
    public_id: {
      type: String,
      required: true, // Cloudinary public_id (for easy deletion/update)
    }
  }
}, { timestamps: true });

const Properties = mongoose.model("Properties", propertySchema);
const Properties2 = mongoose.model("Properties2", propertySchema2);

module.exports = { Properties, Properties2 };
