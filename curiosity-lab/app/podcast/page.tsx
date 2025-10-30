import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Podcast | The Curiosity Lab",
  description: "Audio explorations of psychology, curiosity, and human behavior.",
};

export default function PodcastPage() {
  const episodes = [
    {
      number: 1,
      title: "The Curiosity Paradox",
      description: "Why being curious makes us uncomfortable, yet it's the key to growth and innovation. A deep dive into the psychology of asking questions and embracing uncertainty.",
      duration: "42:15",
      date: "Oct 28, 2025",
    },
    {
      number: 2,
      title: "Understanding Cognitive Biases",
      description: "Exploring the mental shortcuts that lead us astray. From confirmation bias to the availability heuristic, learn how to recognize and overcome these thinking traps.",
      duration: "38:20",
      date: "Oct 21, 2025",
    },
    {
      number: 3,
      title: "The Art of Self-Awareness",
      description: "A conversation about metacognition, emotional intelligence, and the practice of knowing yourself. Featuring practical exercises for developing deeper self-understanding.",
      duration: "45:30",
      date: "Oct 14, 2025",
    },
    {
      number: 4,
      title: "Flow States and Peak Performance",
      description: "What happens in our brains when we're 'in the zone'? Understanding the neuroscience of flow and how to cultivate it in your daily life.",
      duration: "40:12",
      date: "Oct 7, 2025",
    },
    {
      number: 5,
      title: "The Psychology of Motivation",
      description: "Beyond willpower: exploring intrinsic vs. extrinsic motivation, the role of autonomy, and why some goals energize us while others drain us.",
      duration: "43:45",
      date: "Sep 30, 2025",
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
              The Curiosity Lab Podcast
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed mb-8">
              Deep conversations about psychology, human behavior, and the art of understanding ourselves.
            </p>
            
            {/* Subscribe Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                Spotify
              </a>
              <a
                href="#"
                className="inline-flex items-center px-6 py-3 bg-white text-primary border-2 border-primary rounded-md hover:bg-primary hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.182c5.423 0 9.818 4.395 9.818 9.818 0 5.423-4.395 9.818-9.818 9.818-5.423 0-9.818-4.395-9.818-9.818 0-5.423 4.395-9.818 9.818-9.818zM9.273 7.636v8.728L16.364 12l-7.091-4.364z" />
                </svg>
                Apple Podcasts
              </a>
              <a
                href="#"
                className="inline-flex items-center px-6 py-3 bg-white text-primary border-2 border-primary rounded-md hover:bg-primary hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z" />
                </svg>
                RSS Feed
              </a>
            </div>
          </div>
        </section>

        {/* Episodes List */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {episodes.map((episode) => (
              <article
                key={episode.number}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Episode Artwork */}
                  <div className="w-full md:w-48 h-48 bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <div className="text-center text-white">
                      <svg
                        className="w-16 h-16 mx-auto mb-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                      </svg>
                      <p className="text-3xl font-bold">EP {episode.number}</p>
                    </div>
                  </div>

                  {/* Episode Info */}
                  <div className="flex-1 p-6">
                    <div className="flex items-center text-sm text-foreground/60 mb-2">
                      <span>{episode.date}</span>
                      <span className="mx-2">•</span>
                      <span>{episode.duration}</span>
                    </div>
                    
                    <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                      {episode.title}
                    </h2>
                    
                    <p className="text-foreground/70 mb-4 leading-relaxed">
                      {episode.description}
                    </p>

                    {/* Audio Player Placeholder */}
                    <div className="flex items-center space-x-4">
                      <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                        <svg
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-primary rounded-full w-0"></div>
                      </div>
                      <span className="text-sm text-foreground/60">
                        {episode.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Embed Example */}
          <div className="max-w-4xl mx-auto mt-12 bg-secondary rounded-lg p-6">
            <h3 className="text-lg font-semibold text-primary mb-2">
              Listen on Your Favorite Platform
            </h3>
            <p className="text-foreground/70 text-sm">
              Subscribe to get new episodes delivered automatically. Available on Spotify, 
              Apple Podcasts, Google Podcasts, and wherever you listen to podcasts.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
