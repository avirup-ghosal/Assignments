const ViewCard = ({ name, description, type, location, price, image }) => {
  return (
    <div className="bg-white">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">View Property</h2>
      </div>

      {image && (
        <div className="mb-6 overflow-hidden rounded-xl">
          <img
            src={image}
            alt={name}
            className="h-64 w-full object-contain bg-gray-100 transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
        </div>

        <div>
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>

        <div className="space-y-4 rounded-lg bg-gray-50 p-6">
          <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
            <span className="font-medium text-gray-600">Type:</span>
            <span className="text-gray-900">{type}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
            <span className="font-medium text-gray-600">Location:</span>
            <span className="text-gray-900">{location}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-medium text-gray-600">Price:</span>
            <span className="text-lg font-semibold text-slate-900">${price}</span>
          </div>
        </div>

        <div className="mt-6">
          {/* Google maps api integration */}
          {/* <div className="overflow-hidden rounded-lg border border-gray-200">
            <iframe
              title="property-map"
              width="100%"
              height="250"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(location)}`}
            />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ViewCard;