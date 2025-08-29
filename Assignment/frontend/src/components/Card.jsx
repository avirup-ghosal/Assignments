import { useState } from "react";

const Card = ({ name, description, type, location, price }) => {
  return (
    <div className="flex flex-col h-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-[1.02]">
      <div className="flex flex-grow flex-col p-6">
        <h3 className="mb-2 text-2xl font-bold text-gray-900">{name}</h3>
        <p className="mb-4 flex-grow text-gray-600">{description}</p>
        <div className="mt-auto space-y-2">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Type:</span> {type}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Location:</span> {location}
          </p>
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-700">Price:</span> ${price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;