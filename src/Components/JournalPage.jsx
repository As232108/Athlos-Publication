import React, { useState } from "react";

const journalsData = [
  {
    id: 1,
    title: "International Journal of Computer Science",
    category: "Technology",
    description:
      "Publishes cutting-edge research in artificial intelligence, data science, and software engineering.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Journal of Environmental Research",
    category: "Science",
    description:
      "Focuses on studies related to climate change, sustainability, and environmental technology.",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Business and Management Review",
    category: "Commerce",
    description:
      "Explores topics in management, entrepreneurship, and business strategy for modern enterprises.",
    image:
      "https://images.unsplash.com/photo-1554224155-3a589db8a7ed?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    title: "International Journal of Education",
    category: "Education",
    description:
      "Publishes work on teaching innovations, educational psychology, and online learning methods.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    title: "Health and Medical Sciences Journal",
    category: "Medical",
    description:
      "Includes research on healthcare systems, clinical practices, and public health advancements.",
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=600&q=80",
  },
];

const JournalPage = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredJournals = journalsData.filter((journal) => {
    const matchesSearch = journal.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || journal.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-12 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Explore Our Journals
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Discover research across technology, science, education, business, and health fields.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <input
            type="text"
            placeholder="Search journals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full md:w-1/4 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Science">Science</option>
            <option value="Education">Education</option>
            <option value="Commerce">Commerce</option>
            <option value="Medical">Medical</option>
          </select>
        </div>

        {/* Journal Cards */}
        {filteredJournals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredJournals.map((journal) => (
              <div
                key={journal.id}
                className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
              >
                <img
                  src={journal.image}
                  alt={journal.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">
                    {journal.title}
                  </h2>
                  <p className="text-sm text-gray-600 mb-3">{journal.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                      {journal.category}
                    </span>
                    <button className="text-sm text-blue-600 font-medium hover:underline">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 mt-10">No journals found.</p>
        )}
      </div>
    </div>
  );
};

export default JournalPage;
