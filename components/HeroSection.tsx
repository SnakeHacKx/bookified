import React from "react";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <div className="bg-[#f3e4c7] rounded-2xl p-8 md:p-12 shadow-soft-lg overflow-hidden mb-10 md:mb-16">
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
        {/* Left: Heading + description + button */}
        <div className="flex-1 min-w-55">
          <h2 className="page-title-xl">Your Library</h2>
          <p className="mt-4 subtitle max-w-md">
            Convert your books into interactive AI conversations. Listen, learn,
            and discuss your favorite reads.
          </p>

          <button
            type="button"
            className="mt-6 inline-flex items-center gap-3 py-3 px-5 rounded-lg bg-white text-(--text-primary) shadow-soft font-semibold"
          >
            <span className="text-2xl">+</span>
            <span>Add new book</span>
          </button>
        </div>

        {/* Center: Illustration */}
        <div className="flex-1 flex justify-center px-4 md:px-0">
          <div className="w-64 md:w-80 lg:w-105">
            <Image
              src="/assets/hero-illustration.png"
              alt="Vintage books and a globe"
              width={720}
              height={480}
              className="object-contain"
            />
          </div>
        </div>

        {/* Right: Steps card */}
        <div className="w-full md:w-80">
          <div className="bg-white rounded-xl p-5 shadow-soft">
            <ol className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-(--accent-light) border border-(--border-subtle) flex items-center justify-center font-bold text-(--text-primary)">
                  1
                </div>
                <div>
                  <div className="font-semibold">Upload PDF</div>
                  <div className="text-sm text-(--text-secondary)">
                    Add your book file
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-(--accent-light) border border-(--border-subtle) flex items-center justify-center font-bold text-(--text-primary)">
                  2
                </div>
                <div>
                  <div className="font-semibold">AI Processing</div>
                  <div className="text-sm text-(--text-secondary)">
                    We analyze the content
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-(--accent-light) border border-(--border-subtle) flex items-center justify-center font-bold text-(--text-primary)">
                  3
                </div>
                <div>
                  <div className="font-semibold">Voice Chat</div>
                  <div className="text-sm text-(--text-secondary)">
                    Discuss with AI
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
