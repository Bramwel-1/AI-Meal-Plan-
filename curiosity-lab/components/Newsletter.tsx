"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (email) {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="bg-primary-light rounded-lg p-8 md:p-12">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">
          Join the Curiosity Journey
        </h3>
        <p className="text-foreground/70 mb-6">
          Get weekly insights on psychology, human behavior, and the art of
          self-discovery delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-200 font-medium"
          >
            Subscribe
          </button>
        </form>

        {status === "success" && (
          <p className="mt-4 text-green-600 font-medium">
            Thank you for subscribing! Check your inbox.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-red-600 font-medium">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </div>
  );
}
