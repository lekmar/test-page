import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Search, Newspaper } from "lucide-react";
import { newsStories } from "./Index";

interface CategoryInfo {
  name: string;
  count: number;
}

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Get all unique categories with their counts
  const allCategories = useMemo(() => {
    const categoryMap: { [key: string]: number } = {};
    newsStories.forEach((story) => {
      story.categories.forEach((cat) => {
        categoryMap[cat] = (categoryMap[cat] || 0) + 1;
      });
    });

    return Object.entries(categoryMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  // Filter categories based on search
  const filteredCategories = useMemo(() => {
    if (!searchQuery) return allCategories;

    const query = searchQuery.toLowerCase();
    return allCategories.filter((cat) => cat.name.toLowerCase().includes(query));
  }, [searchQuery, allCategories]);

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/?categories=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary hover:text-blue-700 transition-colors font-semibold mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to stories
          </Link>
          <div className="flex items-center gap-2 mb-6">
            <Newspaper className="w-7 h-7 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              All Categories
            </h1>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            Browse {allCategories.length} categories and discover stories
          </p>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-6">No categories found matching "{searchQuery}"</p>
            <button
              onClick={() => setSearchQuery("")}
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-primary/20 p-6 sm:p-8 text-left hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {category.count} {category.count === 1 ? "story" : "stories"}
                  </p>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-lg transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-gray-100">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Explore stories by topic
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Click any category to filter stories and discover content that interests you
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
