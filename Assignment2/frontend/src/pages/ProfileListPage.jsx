import { useState, useEffect } from 'react';
import ProfileCard from '../components/ProfileCard';
import { getPortfolios } from '../api/api';

const ProfileListPage = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState(''); // <-- New state for filter

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const data = await getPortfolios();
        setProfiles(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch portfolios:', error);
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  // <-- New filtering logic
  const filteredProfiles = profiles.filter(profile => {
    const nameMatch = profile.name.toLowerCase().includes(filterText.toLowerCase());
    const titleMatch = profile.title.toLowerCase().includes(filterText.toLowerCase());
    const skillsMatch = profile.skills.some(skill =>
      skill.toLowerCase().includes(filterText.toLowerCase())
    );
    return nameMatch || titleMatch || skillsMatch;
  });

  if (loading) {
    return <div className="p-8 text-center">Loading profiles...</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="mb-8 text-4xl font-bold text-gray-800">Professionals List</h1>
      {/* <-- New input for filtering --> */}
      <input
        type="text"
        placeholder="Filter by name, title, or skills..."
        className="mb-8 w-full rounded-md border p-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        value={filterText}
        onChange={e => setFilterText(e.target.value)}
      />
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProfiles.length > 0 ? (
          filteredProfiles.map((profile) => (
            <ProfileCard key={profile._id} profile={profile} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">No matching profiles found.</p>
        )}
      </div>
    </div>
  );
};

export default ProfileListPage;