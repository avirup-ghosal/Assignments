// Template1.jsx
import React from 'react';

const Template1 = ({ profile }) => {
  return (
    <div className="font-sans text-gray-800">
      <main className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <section id="hero" className="bg-white py-16 text-center md:py-24">
          <div className="container mx-auto">
            <img
              src={profile.profileImage || 'https://via.placeholder.com/150'}
              alt="Profile"
              className="mx-auto mb-4 h-32 w-32 rounded-full object-cover shadow-lg"
            />
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">{profile.name}</h1>
            <h2 className="text-xl font-medium text-blue-600 md:text-2xl">{profile.title}</h2>
            <p className="mt-4 text-lg text-gray-600">{profile.tagline}</p>
          </div>
        </section>

        {/* About Me Section */}
        {profile.bio && (
          <section id="about" className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-8 text-3xl font-bold">About Me</h2>
              <p className="text-lg leading-relaxed text-gray-700">{profile.bio}</p>
              <div className="mt-8 flex flex-col space-y-4 text-gray-700 md:flex-row md:space-x-8 md:space-y-0">
                {profile.location && <p><strong>Location:</strong> {profile.location}</p>}
                {profile.email && <p><strong>Email:</strong> <a href={`mailto:${profile.email}`} className="text-blue-600 hover:underline">{profile.email}</a></p>}
                {profile.phone && <p><strong>Phone:</strong> {profile.phone}</p>}
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {profile.skills && profile.skills.length > 0 && (
          <section id="skills" className="bg-white py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-8 text-3xl font-bold">Skills</h2>
              <div className="flex flex-wrap gap-4">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}
        
        {/* Services Section */}
        {profile.services && profile.services.length > 0 && (
          <section id="services" className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-8 text-3xl font-bold">Services</h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {profile.services.map((service, index) => (
                  <div key={index} className="rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
                    <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Portfolio Section */}
        {profile.projects && profile.projects.length > 0 && (
          <section id="portfolio" className="bg-white py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-8 text-3xl font-bold">Portfolio</h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {profile.projects.map((project, index) => (
                  <div key={index} className="overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-lg">
                    <img
                      src={project.image || 'https://via.placeholder.com/400x300'}
                      alt={project.title}
                      className="h-64 w-full object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                      <p className="mt-2 text-gray-600">{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials Section */}
        {profile.testimonials && profile.testimonials.length > 0 && (
          <section id="testimonials" className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-8 text-3xl font-bold text-center">Testimonials</h2>
              <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center">
                {profile.testimonials.map((testimonial, index) => (
                  <blockquote key={index} className="relative w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                    <p className="text-lg italic leading-relaxed text-gray-700">"{testimonial.quote}"</p>
                    <footer className="mt-4 text-right font-semibold text-gray-900">
                      - {testimonial.client}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}
      
        {/* Contact Section */}
        <section id="contact" className="bg-white py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="mb-4 text-3xl font-bold">Get In Touch</h2>
            <p className="mb-6 text-lg text-gray-600">Have a question or want to work together? Let's talk.</p>
            {profile.email && <a href={`mailto:${profile.email}`} className="rounded-md bg-blue-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-blue-700">Contact Me</a>}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 text-center text-sm text-gray-300">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Template1;