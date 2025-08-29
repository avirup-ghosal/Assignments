const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const projectSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
});

const testimonialSchema = new mongoose.Schema({
  quote: String,
  client: String,
});

const portfolioSchema = new mongoose.Schema({
  template: { type: String, required: true },
  name: { type: String, required: true },
  title: String,
  tagline: String,
  profileImage: String,
  bio: String,
  email: String,
  phone: String,
  location: String,
  socials: {
    github: String,
    linkedin: String,
  },
  skills: [String],
  services: [serviceSchema],
  projects: [projectSchema],
  testimonials: [testimonialSchema],
  blogTitle: String,
  blogSummary: String,
});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

module.exports = Portfolio;