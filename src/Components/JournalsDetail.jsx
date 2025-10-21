import React from 'react';

const journals = [
  {
    id: 1,
    title: "Global Journal of Sport Science, Physical Education, Yoga, Physical And Life Sciences",
    linkText: "Upcoming Link"
  },
  {
    id: 2,
    title: "International Journal of Advanced Research in Engineering and Technology",
    linkText: "Visit Now"
  },
  {
    id: 3,
    title: "Journal of Modern Chemistry and Applied Sciences",
    linkText: "Coming Soon"
  },
  {
    id: 4,
    title: "International Journal of Medical and Health Research",
    linkText: "Visit Now"
  }
];

function JournalsDetail() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 mt-20 space-y-6">
      {journals.map((journal) => (
        <div
          key={journal.id}
          className="flex flex-col md:flex-row justify-between items-start md:items-center px-6 py-4 shadow-md rounded-lg bg-white"
        >
          {/* Left Text */}
          <div className="mb-4 md:mb-0 md:pr-4">
            <h1 className="text-lg md:text-xl font-extrabold text-blue-800 tracking-wide hover:text-green-700 hover:scale-105 transition-all duration-300 cursor-pointer">
              {journal.id}. {journal.title}
            </h1>
          </div>

          {/* Right Text */}
          <div>
            <h1 className="text-lg md:text-xl font-extrabold text-blue-800 hover:text-green-600 hover:scale-110 transition-all duration-300 cursor-pointer">
              {journal.linkText}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JournalsDetail;
        