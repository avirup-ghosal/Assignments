import React, { useState } from "react";
import axios from "axios";

const PropertyForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    description: "",
    location: "",
    price: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // handle text input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle image change
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setMessage("Please upload an image");
      return;
    }

    const data = new FormData();
    data.append("image", image); // file field must be named "image" (as in backend)
    data.append("name", formData.name);
    data.append("type", formData.type);
    data.append("description", formData.description);
    data.append("location", formData.location);
    data.append("price", formData.price);

    try {
      setLoading(true);
      setMessage("");
      const res = await axios.post("http://localhost:3000/api/properties/upload", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("Property uploaded successfully!");
      console.log(res.data);
      setFormData({ name: "", type: "", description: "", location: "", price: "" });
      setImage(null);
    } catch (err) {
      console.error(err);
      setMessage("Failed to upload property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add Property</h2>
      {message && <p className="mb-3 text-blue-600">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Property Name"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          placeholder="Type (e.g., Apartment, House)"
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {loading ? "Uploading..." : "Upload Property"}
        </button>
      </form>
    </div>
  );
};

export default PropertyForm;
