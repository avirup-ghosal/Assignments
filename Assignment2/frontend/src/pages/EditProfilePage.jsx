import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { getPortfolioById, updatePortfolio } from '../api/api';

const EditProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getPortfolioById(id);
        setFormData(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch profile for editing:', error);
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      socials: { ...prevData.socials, [name]: value },
    }));
  };

  const handleServicesChange = (index, e) => {
    const { name, value } = e.target;
    const newServices = [...formData.services];
    newServices[index][name] = value;
    setFormData((prevData) => ({ ...prevData, services: newServices }));
  };

  const handleProjectsChange = (index, e) => {
    const { name, value } = e.target;
    const newProjects = [...formData.projects];
    newProjects[index][name] = value;
    setFormData((prevData) => ({ ...prevData, projects: newProjects }));
  };
  
  const handleTestimonialsChange = (index, e) => {
    const { name, value } = e.target;
    const newTestimonials = [...formData.testimonials];
    newTestimonials[index][name] = value;
    setFormData((prevData) => ({ ...prevData, testimonials: newTestimonials }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Corrected logic: Check if formData.skills is a string before splitting.
      const parsedSkills = Array.isArray(formData.skills) ? formData.skills : (formData.skills || '').split(',').map((s) => s.trim());
      const dataToSubmit = { ...formData, skills: parsedSkills };
      const updatedPortfolio = await updatePortfolio(id, dataToSubmit);
      console.log('Portfolio updated:', updatedPortfolio);
      navigate(`/portfolio/${id}`);
    } catch (error) {
      console.error('Error updating form:', error);
    }
  };

  if (loading || !formData) {
    return <div className="p-8 text-center">Loading profile data...</div>;
  }

  const formSectionClass = "space-y-4 border-b border-gray-200 pb-8";
  const labelClass = "block text-sm font-medium text-gray-700";
  const inputClass = "mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm";
  
  return (
    <div className="mx-auto my-8 max-w-4xl rounded-lg bg-white p-8 shadow-xl">
      <h1 className="mb-6 text-3xl font-bold text-gray-800">Edit Your Portfolio</h1>
      <p className="mb-8 text-gray-600">Editing Template {formData.template}</p>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* --- Hero Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Hero Section</h2>
          <div>
            <label htmlFor="name" className={labelClass}>Name</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="title" className={labelClass}>Title</label>
            <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="tagline" className={labelClass}>Tagline</label>
            <input type="text" name="tagline" id="tagline" value={formData.tagline} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor="profileImage" className={labelClass}>Profile Image URL</label>
            <input type="url" name="profileImage" id="profileImage" value={formData.profileImage} onChange={handleChange} className={inputClass} />
          </div>
        </section>

        {/* --- About Me Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">About Me</h2>
          <div>
            <label htmlFor="bio" className={labelClass}>Bio</label>
            <textarea name="bio" id="bio" rows="4" value={formData.bio} onChange={handleChange} className={inputClass}></textarea>
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email</label>
            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>Phone</label>
            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor="location" className={labelClass}>Location</label>
            <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} className={inputClass} />
          </div>
          <div className="flex gap-4">
            <div>
              <label htmlFor="github" className={labelClass}>GitHub URL</label>
              <input type="url" name="github" id="github" value={formData.socials.github} onChange={handleSocialChange} className={inputClass} />
            </div>
            <div>
              <label htmlFor="linkedin" className={labelClass}>LinkedIn URL</label>
              <input type="url" name="linkedin" id="linkedin" value={formData.socials.linkedin} onChange={handleSocialChange} className={inputClass} />
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div>
            <label htmlFor="skills" className={labelClass}>Skills (comma-separated)</label>
            <input type="text" name="skills" id="skills" value={Array.isArray(formData.skills) ? formData.skills.join(', ') : formData.skills} onChange={handleChange} className={inputClass} placeholder="e.g., React, Node.js, Tailwind CSS" />
          </div>
        </section>

        {/* --- Services Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Services</h2>
          {formData.services.map((service, index) => (
            <div key={index} className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor={`service-title-${index}`} className={labelClass}>Service Title {index + 1}</label>
                <input type="text" name="title" id={`service-title-${index}`} value={service.title} onChange={(e) => handleServicesChange(index, e)} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`service-desc-${index}`} className={labelClass}>Service Description {index + 1}</label>
                <input type="text" name="description" id={`service-desc-${index}`} value={service.description} onChange={(e) => handleServicesChange(index, e)} className={inputClass} />
              </div>
            </div>
          ))}
        </section>
        
        {/* --- Projects Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Portfolio Projects</h2>
          {formData.projects.map((project, index) => (
            <div key={index} className="space-y-2 rounded-lg bg-gray-50 p-4">
              <h3 className="text-lg font-medium">Project {index + 1}</h3>
              <div>
                <label htmlFor={`project-title-${index}`} className={labelClass}>Project Title</label>
                <input type="text" name="title" id={`project-title-${index}`} value={project.title} onChange={(e) => handleProjectsChange(index, e)} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`project-image-${index}`} className={labelClass}>Project Image URL</label>
                <input type="url" name="image" id={`project-image-${index}`} value={project.image} onChange={(e) => handleProjectsChange(index, e)} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`project-desc-${index}`} className={labelClass}>Project Description</label>
                <textarea name="description" id={`project-desc-${index}`} value={project.description} onChange={(e) => handleProjectsChange(index, e)} className={inputClass} />
              </div>
            </div>
          ))}
        </section>

        {/* --- Testimonials Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Testimonials</h2>
          {formData.testimonials.map((testimonial, index) => (
             <div key={index} className="space-y-2 rounded-lg bg-gray-50 p-4">
              <h3 className="text-lg font-medium">Testimonial {index + 1}</h3>
              <div>
                <label htmlFor={`testimonial-quote-${index}`} className={labelClass}>Quote</label>
                <textarea name="quote" id={`testimonial-quote-${index}`} value={testimonial.quote} onChange={(e) => handleTestimonialsChange(index, e)} className={inputClass} rows="3" />
              </div>
              <div>
                <label htmlFor={`testimonial-client-${index}`} className={labelClass}>Client Name</label>
                <input type="text" name="client" id={`testimonial-client-${index}`} value={testimonial.client} onChange={(e) => handleTestimonialsChange(index, e)} className={inputClass} />
              </div>
            </div>
          ))}
        </section>

        {/* --- Blog Section --- */}
        <section className={formSectionClass}>
          <h2 className="text-2xl font-semibold">Blog (Optional)</h2>
          <div>
            <label htmlFor="blogTitle" className={labelClass}>Blog Post Title</label>
            <input type="text" name="blogTitle" id="blogTitle" value={formData.blogTitle} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label htmlFor="blogSummary" className={labelClass}>Blog Post Summary</label>
            <textarea name="blogSummary" id="blogSummary" rows="3" value={formData.blogSummary} onChange={handleChange} className={inputClass} />
          </div>
        </section>

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default EditProfilePage;