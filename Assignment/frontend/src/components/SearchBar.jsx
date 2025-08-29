// import { useEffect, useState } from "react";
// import "./style.css";
// import Card from "./Card";
// import ViewCard from "./ViewCard";
// import PropertyForm from "./PropertyForm";





// const ItemList = ({ data }) => {
//   const [selectedItem, setSelectedItem] = useState(null);

//   // This function will be passed to the modal to close it
//   const handleCloseModal = () => {
//     setSelectedItem(null);
//   };

//   return (
//     <div>
//       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//         {data.map((element) => (
//           <div key={element.id} className="h-full">
//             <Card {...element} />
//             <div className="mt-2 flex justify-center">
//               <button
//                 onClick={() => {
//                   setSelectedItem({
//                     name: element.name,
//                     description: element.description,
//                     type: element.type,
//                     location: element.location,
//                     price: element.price,
//                     image: element.image.url,
//                   });
//                 }}
//                 className="w-full rounded bg-blue-500 px-4 py-2 font-bold text-white transition-colors duration-200 hover:bg-blue-600"
//               >
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* --- Modal Container --- */}
//       {selectedItem && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
//           <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
//             {/* Close button */}
//             <button
//               onClick={handleCloseModal}
//               className="absolute right-4 top-4 text-gray-400 transition-colors duration-200 hover:text-gray-600"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-6 w-6"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//             {/* The ViewCard component */}
//             <ViewCard {...selectedItem} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


// const SearchBar = () => {
//   const [data, setdata] = useState([]);
//   const [query, setquery] = useState("");
//   const [cache, setcache] = useState({});
//   const [showFormModal, setShowFormModal] = useState(false); // State to control modal
  

//   const getData = async () => {
//     if (cache[query]) {
//       setdata(cache[query]);
//       return;
//     }
//     const response = await fetch(
//       `http://localhost:3000/api/properties/read?filter=${query}`
//     );
//     const data = await response.json();
//     setdata(data);
//     setcache((prev) => ({ ...prev, [query]: data }));
//     console.log(data);
//   };

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       getData();
//     }, 300);
//     return () => {
//       clearTimeout(timeout);
//     };
//   }, [query]);

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex items-center justify-between">
//         <div className="w-full max-w-lg">
//           <input
//             type="text"
//             placeholder="Search by name, type, location"
//             className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
//             onChange={(e) => {
//               setquery(e.target.value);
//             }}
//           />
//         </div>

//         {/* Button to trigger the modal */}
//         <button
//           onClick={() => setShowFormModal(true)}
//           className="ml-4 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition-colors duration-200 hover:bg-blue-700"
//         >
//           Add Property
//         </button>
//       </div>

//       <div className="mt-8">
//         <ItemList data={data} />
//       </div>

//       {/* Conditional rendering for the modal */}
//       {showFormModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
//           <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
//             <div className="flex items-center justify-between">
//               <h2 className="text-2xl font-bold text-gray-800">Add New Property</h2>
//               <button onClick={() => setShowFormModal(false)} className="text-gray-400 transition-colors duration-200 hover:text-gray-600">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-6 w-6"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>
//             <div className="mt-4">
//               {/* The actual form component */}
//               <PropertyForm />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


// export default SearchBar;


import { useState, useEffect } from "react";
import Card from "./Card";
import ViewCard from "./ViewCard";
import PropertyForm from "./PropertyForm";

const ItemList = ({ data }) => {
  const [selectedItem, setSelectedItem] = useState(null);

  // This function will be passed to the modal to close it
  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  return (
    <div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((element) => (
          <div key={element.id} className="group h-full">
            <div className="h-full rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-gray-300">
              <Card {...element} />
              <div className="p-4">
                <button
                  onClick={() => {
                    setSelectedItem({
                      name: element.name,
                      description: element.description,
                      type: element.type,
                      location: element.location,
                      price: element.price,
                      image: element.image.url,
                    });
                  }}
                  className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- Modal Container --- */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            {/* Close button */}
            <button
              onClick={handleCloseModal}
              className="absolute right-6 top-6 z-10 rounded-full bg-white/90 p-2 text-gray-500 shadow-md transition-colors duration-200 hover:bg-white hover:text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {/* The ViewCard component */}
              <ViewCard {...selectedItem} />
          </div>
        </div>
      )}
    </div>
  );
};

const SearchBar = () => {
  const [data, setdata] = useState([]);
  const [query, setquery] = useState("");
  const [cache, setcache] = useState({});
  const [showFormModal, setShowFormModal] = useState(false); // State to control modal

  const getData = async () => {
    if (cache[query]) {
      setdata(cache[query]);
      return;
    }
    const response = await fetch(
      `http://localhost:3000/api/properties/read?filter=${query}`
    );
    const data = await response.json();
    setdata(data);
    setcache((prev) => ({ ...prev, [query]: data }));
    console.log(data);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      getData();
    }, 300);
    return () => {
      clearTimeout(timeout);
    };
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="w-full max-w-2xl">
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by name, type, location..."
                  className="w-full rounded-xl border-0 bg-white py-4 pl-12 pr-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-slate-600 sm:text-sm sm:leading-6"
                  onChange={(e) => {
                    setquery(e.target.value);
                  }}
                />
              </div>
            </div>

            {/* Button to trigger the modal */}
            <button
              onClick={() => setShowFormModal(true)}
              className="whitespace-nowrap rounded-xl bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
            >
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Property
              </span>
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {data.length > 0 ? (
            <div className="mb-6">
              <p className="text-sm text-gray-600">
                {data.length} {data.length === 1 ? 'property' : 'properties'} found
              </p>
            </div>
          ) : null}
          
          <ItemList data={data} />
          
          {data.length === 0 && query && (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="text-center">
                <svg className="mx-auto h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">No properties found</h3>
                <p className="mt-2 text-gray-500">Try adjusting your search terms or browse all properties.</p>
              </div>
            </div>
          )}
        </div>

        {/* Conditional rendering for the modal */}
        {showFormModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
              <div className="sticky top-0 z-10 bg-white px-8 py-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Add New Property</h2>
                  <button 
                    onClick={() => setShowFormModal(false)} 
                    className="rounded-full bg-gray-100 p-2 text-gray-500 transition-colors duration-200 hover:bg-gray-200 hover:text-gray-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="p-8">
                {/* The actual form component */}
                <PropertyForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;