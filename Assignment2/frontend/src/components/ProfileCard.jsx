import { Link } from 'react-router-dom';

const ProfileCard = ({ profile }) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      <div className="p-6">
        <img
          src={profile.profileImage || 'https://via.placeholder.com/150'}
          alt={`${profile.name} profile`}
          className="mb-4 h-24 w-24 rounded-full object-cover"
        />
        <h3 className="text-2xl font-bold text-gray-900">{profile.name}</h3>
        <p className="text-lg text-blue-600">{profile.title}</p>
        <p className="mt-2 text-gray-600 line-clamp-3">{profile.bio}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.skills.map((skill, index) => (
            <span key={index} className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-auto flex justify-between border-t p-6">
        <Link
          to={`/portfolio/${profile._id}`}
          className="block rounded-md bg-green-500 px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-green-600"
        >
          View Portfolio
        </Link>
        <Link
          to={`/edit/${profile._id}`}
          className="block rounded-md bg-yellow-500 px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-yellow-600"
        >
          Edit Profile
        </Link>
      </div>
    </div>
  );
};

export default ProfileCard;