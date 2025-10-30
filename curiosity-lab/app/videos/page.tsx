import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Videos | The Curiosity Lab",
  description: "Visual explorations of psychology, human behavior, and curiosity.",
};

export default function VideosPage() {
  const videos = [
    {
      title: "The Science of Persuasion",
      description: "Exploring the psychological principles behind influence and how they shape our decisions every day.",
      duration: "12:34",
      views: "15K",
      date: "Oct 22, 2025",
    },
    {
      title: "Why We Procrastinate (And How to Stop)",
      description: "Understanding the psychology of procrastination and practical strategies to overcome it.",
      duration: "10:15",
      views: "23K",
      date: "Oct 18, 2025",
    },
    {
      title: "The Zeigarnik Effect Explained",
      description: "A 3-minute psychology lesson on why unfinished tasks stay in our minds.",
      duration: "3:42",
      views: "31K",
      date: "Oct 12, 2025",
    },
    {
      title: "Body Language: Reading Between the Lines",
      description: "Decoding nonverbal communication and what people really mean.",
      duration: "15:20",
      views: "19K",
      date: "Oct 8, 2025",
    },
    {
      title: "The Power of Cognitive Reframing",
      description: "How changing your perspective can transform your emotional experience.",
      duration: "8:45",
      views: "12K",
      date: "Oct 3, 2025",
    },
    {
      title: "Understanding Confirmation Bias",
      description: "Why we see what we want to see and how to think more objectively.",
      duration: "11:30",
      views: "27K",
      date: "Sep 28, 2025",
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
              Videos
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Visual explorations of psychology, behavioral insights, and the science of human nature.
            </p>
          </div>
        </section>

        {/* Videos Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  {/* Video Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-primary-light to-accent flex items-center justify-center relative group">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                    <svg
                      className="w-16 h-16 text-white relative z-10 group-hover:scale-110 transition-transform"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="p-5">
                    <h3 className="text-lg font-serif font-bold text-primary mb-2 hover:text-primary/80 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-foreground/70 mb-3 leading-relaxed">
                      {video.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-foreground/60">
                      <span>{video.views} views</span>
                      <span>{video.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* YouTube Embed Example */}
            <div className="mt-16 bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200">
              <div className="p-6 bg-secondary">
                <h2 className="text-2xl font-serif font-bold text-primary mb-2">
                  Featured: The Psychology of Decision Making
                </h2>
                <p className="text-foreground/70">
                  An in-depth exploration of how we make choices and the hidden biases that influence us.
                </p>
              </div>
              <div className="aspect-video bg-gray-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg
                    className="w-20 h-20 mx-auto mb-4 text-primary"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <p className="text-foreground/60 text-sm">
                    YouTube video embed placeholder
                  </p>
                  <p className="text-foreground/40 text-xs mt-2">
                    Replace with: &lt;iframe src="https://www.youtube.com/embed/VIDEO_ID"&gt;&lt;/iframe&gt;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
