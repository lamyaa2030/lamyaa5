import React, { useState, useEffect, useCallback } from "react";
import { Movie } from "@/entities/Movie";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import MovieCard from "@/components/MovieCard";
import MovieModal from "@/components/MovieModal";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState("all");

  const filterMovies = useCallback(() => {
    let filtered = movies;
    if (searchTerm) {
      filtered = filtered.filter((m) =>
        (m.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.description || "").toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedGenre !== "all") filtered = filtered.filter((m) => m.genre === selectedGenre);
    setFilteredMovies(filtered);
  }, [movies, searchTerm, selectedGenre]);

  useEffect(() => { loadMovies(); }, []);
  useEffect(() => { filterMovies(); }, [filterMovies]);

  const loadMovies = async () => {
    try {
      const movieData = await Movie.list();
      setMovies(movieData);
    } catch (e) { console.error(e); }
    setIsLoading(false);
  };

  const genres = [...new Set(movies.map((m) => m.genre).filter(Boolean))];

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="aspect-[2/3] bg-gray-800/50 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Discover Amazing <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Movies</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Explore our curated collection of the finest films
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedGenre === "all" ? "default" : "outline"}
            onClick={() => setSelectedGenre("all")}
            className="bg-white/10 border-white/20 text-white hover:bg-purple-500/20"
          >
            All
          </Button>
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={selectedGenre === genre ? "default" : "outline"}
              onClick={() => setSelectedGenre(genre)}
              className="bg-white/10 border-white/20 text-white hover:bg-purple-500/20"
            >
              {genre}
            </Button>
          ))}
        </div>
      </motion.div>

      {filteredMovies.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <div className="w-32 h-32 mx-auto mb-6 bg-gray-800/50 rounded-full flex items-center justify-center">
            <Search className="w-16 h-16 text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold text-white mb-2">No movies found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <AnimatePresence>
            {filteredMovies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} onClick={() => setSelectedMovie(movie)} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <MovieModal movie={selectedMovie} isOpen={!!selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
}
