import { Link } from 'react-router-dom';

const TemplateSelector = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-8">
      <div className="text-center">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">Choose Your Portfolio Template</h1>
        <div className="flex flex-col gap-8 md:flex-row">
          <Link
            to="/create?template=1"
            className="flex transform cursor-pointer flex-col items-center rounded-lg border border-gray-300 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            <h2 className="text-2xl font-semibold">Template 1 (Modern)</h2>
            <p className="mt-2 text-gray-600">Clean, professional look.</p>
          </Link>
          <Link
            to="/create?template=2"
            className="flex transform cursor-pointer flex-col items-center rounded-lg border border-gray-300 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            <h2 className="text-2xl font-semibold">Template 2 (Creative)</h2>
            <p className="mt-2 text-gray-600">Bold, artistic layout.</p>
          </Link>
        </div>
        <div className="mt-12">
          <Link
            to="/profiles"
            className="inline-block rounded-md bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-blue-700"
          >
            View Existing Profiles
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;