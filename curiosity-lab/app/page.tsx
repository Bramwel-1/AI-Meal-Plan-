import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  const featuredArticles = [
    {
      title: "The Hidden Architecture of Habits",
      excerpt: "Discover how small behavioral patterns shape our daily lives and learn the science behind habit formation.",
      date: "Oct 25, 2025",
      readTime: "8 min read",
      slug: "hidden-architecture-habits",
    },
    {
      title: "Why Curiosity is Your Superpower",
      excerpt: "Exploring the neuroscience of curiosity and how asking better questions can transform your thinking.",
      date: "Oct 20, 2025",
      readTime: "6 min read",
      slug: "curiosity-superpower",
    },
    {
      title: "The Psychology of First Impressions",
      excerpt: "What happens in the first 7 seconds of meeting someone? Understanding the cognitive shortcuts our brains take.",
      date: "Oct 15, 2025",
      readTime: "7 min read",
      slug: "psychology-first-impressions",
    },
  ];

  return (
    <>
      <Navigation />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary-light to-white">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6">
              Exploring the Hidden Patterns of Human Behavior
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 mb-8 leading-relaxed">
              A digital curiosity lab where psychology meets self-discovery.
              Dive into the fascinating world of behavioral science, emotional intelligence,
              and the art of understanding ourselves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/articles"
                className="px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-200 font-medium"
              >
                Read Articles
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 bg-white text-primary border-2 border-primary rounded-md hover:bg-primary hover:text-white transition-colors duration-200 font-medium"
              >
                About Me
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Content */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center">
              Latest Insights
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredArticles.map((article, index) => (
                <article
                  key={article.slug}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-6">
                    <div className="flex items-center text-sm text-foreground/60 mb-3">
                      <span>{article.date}</span>
                      <span className="mx-2">•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-primary mb-3 hover:text-primary/80 transition-colors">
                      <Link href={`/articles/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-foreground/70 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="text-primary font-medium hover:underline"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Video */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-8 text-center">
              Latest Video
            </h2>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <div className="aspect-video bg-gray-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg
                    className="w-20 h-20 mx-auto mb-4 text-primary"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <p className="text-foreground/70">
                    The Science of Persuasion: Understanding Influence
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                  The Science of Persuasion
                </h3>
                <p className="text-foreground/70 mb-4">
                  Exploring the psychological principles behind influence and how they shape our decisions every day.
                </p>
                <Link
                  href="/videos"
                  className="text-primary font-medium hover:underline"
                >
                  Watch more videos →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Podcast */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-8 text-center">
              Latest Podcast Episode
            </h2>
            <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-32 h-32 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-16 h-16 text-primary"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                    Ep 1: The Curiosity Paradox
                  </h3>
                  <p className="text-foreground/70 mb-4">
                    Why being curious makes us uncomfortable, yet it's the key to growth and innovation. 
                    A deep dive into the psychology of asking questions.
                  </p>
                  <Link
                    href="/podcast"
                    className="text-primary font-medium hover:underline"
                  >
                    Listen to all episodes →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <Newsletter />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
