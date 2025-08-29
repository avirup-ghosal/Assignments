import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPortfolioById } from '../api/api';
import Template1 from '../templates/Template1';
import Template2 from '../templates/Template2';

const PortfolioPage = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getPortfolioById(id);
        setProfile(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center">Loading portfolio...</div>;
  }

  if (!profile) {
    return <div className="p-8 text-center">Profile not found.</div>;
  }

  // Render the correct template based on the data
  switch (profile.template) {
    case '2':
      return <Template2 profile={profile} />;
    case '1':
    default:
      return <Template1 profile={profile} />;
  }
};

export default PortfolioPage;