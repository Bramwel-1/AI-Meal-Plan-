import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Resources | The Curiosity Lab",
  description: "Books, courses, and research that shaped my understanding of psychology and human behavior.",
};

export default function ResourcesPage() {
  const books = [
    {
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      description: "A masterclass in cognitive biases and the two systems that drive our thinking.",
      category: "Cognitive Psychology",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      description: "The definitive guide to building good habits and breaking bad ones through small changes.",
      category: "Behavioral Change",
    },
    {
      title: "Influence: The Psychology of Persuasion",
      author: "Robert Cialdini",
      description: "Six universal principles of influence and how they shape our decisions.",
      category: "Social Psychology",
    },
    {
      title: "Emotional Intelligence",
      author: "Daniel Goleman",
      description: "Why EQ matters more than IQ for success and fulfillment.",
      category: "Emotional Intelligence",
    },
    {
      title: "The Power of Now",
      author: "Eckhart Tolle",
      description: "A guide to spiritual enlightenment and living in the present moment.",
      category: "Mindfulness",
    },
    {
      title: "Predictably Irrational",
      author: "Dan Ariely",
      description: "The hidden forces that shape our decisions and why we're not as rational as we think.",
      category: "Behavioral Economics",
    },
  ];

  const courses = [
    {
      title: "The Science of Well-Being",
      platform: "Yale University (Coursera)",
      description: "Evidence-based strategies for increasing happiness and building better habits.",
    },
    {
      title: "Introduction to Psychology",
      platform: "MIT OpenCourseWare",
      description: "Comprehensive overview of psychological science from one of the world's top universities.",
    },
    {
      title: "Learning How to Learn",
      platform: "UC San Diego (Coursera)",
      description: "Powerful mental tools to help you master tough subjects and optimize learning.",
    },
  ];

  const papers = [
    {
      title: "The Neuroscience of Curiosity",
      authors: "Gruber, M. J., Gelman, B. D., & Ranganath, C.",
      journal: "Neuron, 2014",
      description: "How curiosity enhances learning and memory through dopamine-driven reward circuits.",
    },
    {
      title: "Mindset: The New Psychology of Success",
      authors: "Dweck, C. S.",
      journal: "Random House, 2006",
      description: "Research on fixed vs. growth mindsets and their impact on achievement.",
    },
    {
      title: "The Marshmallow Test",
      authors: "Mischel, W.",
      journal: "Little, Brown and Company, 2014",
      description: "Classic research on self-control, delayed gratification, and willpower.",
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
              Resources
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Books, courses, and research papers that shaped my understanding of 
              psychology, human behavior, and the curious mind.
            </p>
          </div>
        </section>

        {/* Books Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Essential Books
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-16 bg-primary-light rounded flex-shrink-0 mr-4"></div>
                    <div>
                      <span className="text-xs font-medium text-primary bg-primary-light px-2 py-1 rounded-full">
                        {book.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-primary mb-1">
                    {book.title}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-3">
                    by {book.author}
                  </p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {book.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-20 bg-secondary py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Recommended Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-primary mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-3">
                    {course.platform}
                  </p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Research Papers Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">
              Key Research & Papers
            </h2>
            <div className="space-y-6">
              {papers.map((paper, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-xl font-serif font-bold text-primary mb-2">
                    {paper.title}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-3">
                    {paper.authors} — <em>{paper.journal}</em>
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    {paper.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-primary-light rounded-lg p-8 text-center">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">
              Want More Recommendations?
            </h2>
            <p className="text-foreground/70 mb-6">
              I regularly share new books, research, and resources in my newsletter. 
              Join to stay updated on the latest insights in psychology and human behavior.
            </p>
            <a
              href="/"
              className="inline-block px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium"
            >
              Subscribe to Newsletter
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
