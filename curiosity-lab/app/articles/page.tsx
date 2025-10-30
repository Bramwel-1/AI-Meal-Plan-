import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Articles | The Curiosity Lab",
  description: "Explore essays and deep dives on behavioral psychology, human behavior, and self-discovery.",
};

export default function ArticlesPage() {
  const articles = [
    {
      title: "The Hidden Architecture of Habits",
      excerpt: "Discover how small behavioral patterns shape our daily lives and learn the science behind habit formation. We explore the habit loop, environmental triggers, and practical strategies for building lasting change.",
      date: "Oct 25, 2025",
      readTime: "8 min read",
      slug: "hidden-architecture-habits",
      category: "Behavioral Psychology",
    },
    {
      title: "Why Curiosity is Your Superpower",
      excerpt: "Exploring the neuroscience of curiosity and how asking better questions can transform your thinking. Learn why curious minds are more creative, adaptable, and successful.",
      date: "Oct 20, 2025",
      readTime: "6 min read",
      slug: "curiosity-superpower",
      category: "Curiosity",
    },
    {
      title: "The Psychology of First Impressions",
      excerpt: "What happens in the first 7 seconds of meeting someone? Understanding the cognitive shortcuts our brains take and how to make authentic connections.",
      date: "Oct 15, 2025",
      readTime: "7 min read",
      slug: "psychology-first-impressions",
      category: "Human Behavior",
    },
    {
      title: "Emotional Intelligence: Beyond the Buzzword",
      excerpt: "A practical guide to understanding and developing emotional intelligence. Learn the five core competencies and how they impact your relationships and success.",
      date: "Oct 10, 2025",
      readTime: "10 min read",
      slug: "emotional-intelligence-guide",
      category: "Emotional Intelligence",
    },
    {
      title: "Mind Hacking: Rewiring Your Thought Patterns",
      excerpt: "Discover cognitive techniques to identify and change limiting beliefs. A deep dive into metacognition and the power of conscious thought management.",
      date: "Oct 5, 2025",
      readTime: "9 min read",
      slug: "mind-hacking-thought-patterns",
      category: "Mind Hacking",
    },
    {
      title: "The Art of Self-Awareness",
      excerpt: "Why knowing yourself is the foundation of personal growth. Practical exercises and frameworks for developing deeper self-understanding.",
      date: "Sep 30, 2025",
      readTime: "7 min read",
      slug: "art-of-self-awareness",
      category: "Self-Discovery",
    },
  ];

  return (
    <>
      <Navigation />
      
      <main className="min-h-screen pt-24 pb-20">
        {/* Header */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              Articles
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Essays, reflections, and deep dives on behavioral psychology, 
              human behavior, and the fascinating patterns of the mind.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articles.map((article, index) => (
                <article
                  key={article.slug}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-primary bg-primary-light px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                      <div className="flex items-center text-sm text-foreground/60">
                        <span>{article.date}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-serif font-bold text-primary mb-3 hover:text-primary/80 transition-colors">
                      <Link href={`/articles/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h2>
                    
                    <p className="text-foreground/70 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/articles/${article.slug}`}
                        className="text-primary font-medium hover:underline inline-flex items-center"
                      >
                        Read article
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                      <span className="text-sm text-foreground/60">
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
