"use client";
import Image from "next/image";
import { getRecieps } from "./lib/recipes";
import { useState, useMemo } from "react";
import { RecipeCard } from "./components/business/RecipeCard";
import { GitFork, TrendingUp, Users, Search } from "lucide-react";
import { Button } from "./components/primative/Button";
import { Input } from "./components/primative/Input";

export default function Home() {
  const recipes = getRecieps();
  const [searchTerm, setSearchTerm] = useState("");
  // Filter recipes based on search term
  const filteredRecipes = useMemo(() => {
    if (!searchTerm.trim()) return recipes;

    const term = searchTerm.toLowerCase();
    return recipes.filter(
      (recipe) =>
        recipe.title.toLowerCase().includes(term) ||
        recipe.author.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl font-bold text-white md:text-7xl">
              Fork, Remix & Share
              <span className="block bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
                Your Recipes
              </span>
            </h1>
            <p className="mb-8 text-xl text-white/90 md:text-2xl">
              Like GitHub for cooking. Track recipe evolution, give credit to
              creators, and build on each other's culinary innovations.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                className="h-14 px-8 text-lg shadow-glow"
                onClick={() => {
                  document.getElementById("search-section")?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }}
              >
                Explore Recipes
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </header>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-xl border bg-gradient-card p-6 shadow-md transition-shadow hover:shadow-lg">
            <GitFork className="mb-4 h-10 w-10 text-primary" />
            <h3 className="mb-2 text-xl font-semibold">Fork & Remix</h3>
            <p className="text-muted-foreground">
              Clone any recipe, modify it to your taste, and publish with
              automatic attribution.
            </p>
          </div>
          <div className="rounded-xl border bg-gradient-card p-6 shadow-md transition-shadow hover:shadow-lg">
            <TrendingUp className="mb-4 h-10 w-10 text-secondary" />
            <h3 className="mb-2 text-xl font-semibold">Track Evolution</h3>
            <p className="text-muted-foreground">
              Visualize recipe lineage with remix trees showing how dishes
              evolve over time.
            </p>
          </div>
          <div className="rounded-xl border bg-gradient-card p-6 shadow-md transition-shadow hover:shadow-lg">
            <Users className="mb-4 h-10 w-10 text-accent" />
            <h3 className="mb-2 text-xl font-semibold">Community Driven</h3>
            <p className="text-muted-foreground">
              Join a community of creators building on each other's culinary
              innovations.
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section id="search-section" className="border-y bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search recipes, ingredients, or chefs..."
                className="h-14 pl-12 pr-4 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-8 text-3xl font-bold">
          {searchTerm
            ? `Search Results (${filteredRecipes.length})`
            : "Featured Recipes"}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-lg text-muted-foreground">
                No recipes found matching "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
