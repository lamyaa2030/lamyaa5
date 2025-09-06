import React from "react";
import { motion } from "framer-motion";
import { Star, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MovieCard({ movie, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Card
        className="group relative overflow-hidden bg-gray-900/50 border-white/10 cursor-pointer transition-all duration-300 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/25"
        onClick={onClick}
      >
        <div className="aspect-[2/3] relative overflow-hidden">
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/fallback/600/900";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">{movie.title}</h3>

              <div className="flex items-center gap-2 mb-3">
                {movie.year && (
                  <div className="flex items-center gap-1 text-gray-300">
                    <Calendar className="w-3 h-3" />
                    <span className="text-sm">{movie.year}</span>
                  </div>
                )}
                {movie.rating && (
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-sm">{movie.rating}</span>
                  </div>
                )}
                {movie.duration && (
                  <div className="flex items-center gap-1 text-gray-300">
                    <Clock className="w-3 h-3" />
                    <span className="text-sm">{movie.duration}</span>
                  </div>
                )}
              </div>

              {movie.genre && (
                <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">{movie.genre}</Badge>
              )}

              <div className="mt-3">
                <div className="w-full bg-white/20 rounded-full p-1">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-center text-white text-sm font-medium py-1 rounded-full">
                    Watch Trailer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
