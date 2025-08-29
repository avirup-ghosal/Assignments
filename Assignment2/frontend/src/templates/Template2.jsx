// Template2.jsx
import React from 'react';

const Template2 = ({ profile }) => {
  return (
    <div className="bg-gray-900 font-sans text-white">
      <main className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <section id="hero" className="py-24 md:py-32">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-extrabold text-emerald-400 md:text-7xl">{profile.name}</h1>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">{profile.title}</h2>
            <p className="mt-4 text-xl italic text-gray-400">{profile.tagline}</p>
          </div>
        </section>

        {/* About Me Section */}
        {profile.bio && (
          <section id="about" className="bg-gray-800 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-10 text-4xl font-bold text-emerald-400">About Me</h2>
              <div className="flex flex-col items-center md:flex-row md:space-x-8">
                <img
                  src={profile.profileImage || 'https://via.placeholder.com/200'}
                  alt="Profile"
                  className="mb-6 h-48 w-48 rounded-lg object-cover shadow-lg md:mb-0"
                />
                <div>
                  <p className="text-lg leading-relaxed text-gray-300">{profile.bio}</p>
                  <div className="mt-6 space-y-2 text-gray-300">
                    {profile.location && <p><strong>Location:</strong> {profile.location}</p>}
                    {profile.email && <p><strong>Email:</strong> <a href={`mailto:${profile.email}`} className="text-emerald-400 hover:underline">{profile.email}</a></p>}
                    {profile.phone && <p><strong>Phone:</strong> {profile.phone}</p>}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {profile.skills && profile.skills.length > 0 && (
          <section id="skills" className="py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-10 text-4xl font-bold text-emerald-400">Skills</h2>
              <div className="flex flex-wrap gap-6">
                {profile.skills.map((skill, index) => (
                  <div key={index} className="rounded-full border-2 border-emerald-400 px-6 py-2 text-lg font-medium text-emerald-400 transition-colors hover:bg-emerald-400 hover:text-gray-900">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Services Section */}
        {profile.services && profile.services.length > 0 && (
          <section id="services" className="bg-gray-800 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-10 text-4xl font-bold text-emerald-400">Services</h2>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                {profile.services.map((service, index) => (
                  <div key={index} className="rounded-lg border-2 border-gray-700 p-8">
                    <h3 className="mb-2 text-3xl font-bold text-white">{service.title}</h3>
                    <p className="text-gray-400">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Portfolio Section */}
        {profile.projects && profile.projects.length > 0 && (
          <section id="portfolio" className="py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-10 text-4xl font-bold text-emerald-400">Portfolio</h2>
              <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
                {profile.projects.map((project, index) => (
                  <div key={index} className="rounded-lg bg-gray-800 p-4 shadow-lg">
                    <img
                      src={project.image || 'https://via.placeholder.com/400x300'}
                      alt={project.title}
                      className="mb-4 h-64 w-full rounded-lg object-cover"
                    />
                    <h3 className="mb-2 text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="text-gray-400">{project.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials Section */}
        {profile.testimonials && profile.testimonials.length > 0 && (
          <section id="testimonials" className="bg-gray-800 py-16">
            <div className="container mx-auto px-6">
              <h2 className="mb-10 text-4xl font-bold text-center text-emerald-400">Testimonials</h2>
              <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center">
                {profile.testimonials.map((testimonial, index) => (
                  <blockquote key={index} className="w-full max-w-lg rounded-lg border-2 border-emerald-400 p-8">
                    <p className="text-xl italic leading-relaxed text-gray-300">"{testimonial.quote}"</p>
                    <footer className="mt-4 text-right font-semibold text-white">
                      - {testimonial.client}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section id="contact" className="py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="mb-4 text-4xl font-bold text-emerald-400">Let's Connect</h2>
            <p className="mb-6 text-xl text-gray-400">Ready to build something amazing? Reach out.</p>
            {profile.email && <a href={`mailto:${profile.email}`} className="rounded-lg bg-emerald-400 px-8 py-3 font-semibold text-gray-900 transition-colors hover:bg-emerald-500">Say Hello</a>}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 text-center text-sm text-gray-500">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Template2;