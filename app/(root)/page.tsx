import React from "react";

import { BookCard } from "@/components/BookCard";
import { HeroSection } from "@/components/HeroSection";
import { sampleBooks } from "@/lib/constants";

export default function Page() {
  return (
    // <main className="wrapper new-book">
    <main className="wrapper container">
      <section className="mx-auto max-w-7xl">
        <HeroSection />

        <div className="library-books-grid">
          {sampleBooks.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              author={book.author}
              coverURL={book.coverURL}
              slug={book.slug}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
