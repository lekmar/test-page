import { useParams, Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, Newspaper } from "lucide-react";
import { newsStories } from "./Index";

export default function Story() {
  const { id } = useParams<{ id: string }>();
  const [, setSearchParams] = useSearchParams();
  const storyId = parseInt(id || "1", 10);
  const story = newsStories.find((s) => s.id === storyId);

  if (!story) {
    return (
      <div className="min-h-screen bg-white">
        <header className="border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Link to="/" className="flex items-center gap-2 text-primary hover:text-blue-700">
              <ChevronLeft className="w-5 h-5" />
              Back to stories
            </Link>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Story not found</h1>
          <p className="text-gray-600 mb-8">The story you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to homepage
          </Link>
        </main>
      </div>
    );
  }

  const relatedStories = newsStories
    .filter(
      (s) =>
        s.categories.some((cat) => story.categories.includes(cat)) &&
        s.id !== story.id
    )
    .slice(0, 3);

  const handleCategoryClick = (category: string) => {
    setSearchParams({ categories: category });
    setTimeout(() => window.location.href = "/?categories=" + category, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary hover:text-blue-700 transition-colors font-semibold"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to stories
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Hero Image */}
        <div className="relative overflow-hidden rounded-lg bg-gray-200 h-96 sm:h-[28rem] mb-8">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Metadata */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {story.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="text-xs font-bold text-primary uppercase tracking-widest bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            {story.title}
          </h1>
          <p className="text-gray-600 text-lg">{story.date}</p>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12 sm:mb-16">
          <div className="space-y-6 text-gray-700 leading-relaxed">
            {story.content ? (
              story.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-lg">
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="text-lg">{story.excerpt}</p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-b border-gray-100 py-8 sm:py-12 my-8 sm:my-12">
          <div className="flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <Newspaper className="w-6 h-6 text-gray-400" />
            <div className="h-px flex-1 bg-gray-200" />
          </div>
        </div>

        {/* Related Stories */}
        {relatedStories.length > 0 && (
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
              More stories like this
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedStories.map((relatedStory) => (
                <Link key={relatedStory.id} to={`/story/${relatedStory.id}`}>
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg bg-gray-200 h-48 mb-4">
                      <img
                        src={relatedStory.image}
                        alt={relatedStory.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
                      {relatedStory.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                      {relatedStory.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gray-50 rounded-lg p-8 sm:p-12 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            Never miss a story
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for daily updates straight to your inbox
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Subscribe
          </button>
        </div>
      </main>
    </div>
  );
}
