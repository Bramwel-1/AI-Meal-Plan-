import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";

export const metadata = {
  title: "About | The Curiosity Lab",
  description: "Learn about the mission behind The Curiosity Lab and the journey into behavioral psychology.",
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      
      <main className="min-h-screen pt-24 pb-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 text-center">
              About The Curiosity Lab
            </h1>
            
            {/* Profile Section */}
            <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-24 h-24 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-serif font-bold text-primary mb-4">
                  Welcome to My Digital Lab
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  I'm a curious explorer of the human mind, fascinated by the invisible patterns 
                  that shape our behavior, decisions, and relationships. This space is where I share 
                  my discoveries, questions, and insights about psychology, curiosity, and self-discovery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16 bg-secondary py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-6 text-center">
              The Mission
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground/70 leading-relaxed mb-4">
                The Curiosity Lab exists at the intersection of psychology, curiosity, and self-discovery. 
                My mission is to make behavioral science accessible, engaging, and actionable—helping you 
                understand not just what people do, but why they do it.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Through articles, videos, and podcast episodes, I explore topics like:
              </p>
              <ul className="space-y-2 text-foreground/70 mb-4">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>The hidden architecture of habits and how to build lasting change</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Emotional intelligence and the art of understanding ourselves and others</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Cognitive biases and mental shortcuts that influence our thinking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>The neuroscience of curiosity and why asking questions matters</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Mind hacking techniques for rewiring thought patterns</span>
                </li>
              </ul>
              <p className="text-foreground/70 leading-relaxed">
                This isn't just theory—it's practical psychology you can apply to your daily life, 
                relationships, and personal growth journey.
              </p>
            </div>
          </div>
        </section>

        {/* Journey Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-6 text-center">
              The Journey
            </h2>
            <div className="space-y-6 text-foreground/70 leading-relaxed">
              <p>
                My fascination with human behavior began with a simple question: <em>"Why do people 
                do what they do?"</em> This curiosity led me down a rabbit hole of psychology research, 
                behavioral economics, neuroscience, and philosophy.
              </p>
              <p>
                I realized that understanding ourselves—our motivations, biases, emotions, and 
                patterns—is the foundation for everything: better relationships, smarter decisions, 
                meaningful work, and authentic living.
              </p>
              <p>
                The Curiosity Lab is my way of sharing this journey with you. It's a space for 
                exploration, reflection, and growth. A place where we can ask better questions, 
                challenge assumptions, and discover the fascinating complexity of being human.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8 text-center">
              Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                  Curiosity First
                </h3>
                <p className="text-foreground/70">
                  Questions over answers. Exploration over certainty. Growth over comfort.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary"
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
                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                  Evidence-Based
                </h3>
                <p className="text-foreground/70">
                  Grounded in research, psychology, and science—not pseudoscience or quick fixes.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-2">
                  Practical & Human
                </h3>
                <p className="text-foreground/70">
                  Real insights you can apply. Compassionate understanding of human complexity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Newsletter />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
