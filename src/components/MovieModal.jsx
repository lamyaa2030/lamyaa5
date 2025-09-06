import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Calendar, Clock, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function MovieModal({ movie, isOpen, onClose }) {
  if (!movie) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-4xl w-full bg-gray-900/95 border-white/20 p-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>

              <div className="aspect-video bg-black relative">
                {movie.trailer_url ? (
                  <iframe
                    src={movie.trailer_url}
                    className="w-full h-full"
                    frameBorder="0"
                    allowFullScreen
                    title={`${movie.title} Trailer`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                        <Play className="w-12 h-12 text-gray-400" />
                      </div>
                      <p className="text-gray-400">Trailer not available</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={movie.poster_url}
                      alt={movie.title}
                      className="w-48 h-72 object-cover rounded-lg shadow-2xl"
                      onError={(e) => {
                        e.currentTarget.src = "https://picsum.photos/seed/fallback/600/900";
                      }}
                    />
                  </div>

                  <div className="flex-1">
                    <h1 className="text-4xl font-bold text-white mb-4">{movie.title}</h1>

                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      {movie.year && (
                        <div className="flex items-center gap-1 text-gray-300">
                          <Calendar className="w-4 h-4" />
                          <span>{movie.year}</span>
                        </div>
                      )}
                      {movie.duration && (
                        <div className="flex items-center gap-1 text-gray-300">
                          <Clock className="w-4 h-4" />
                          <span>{movie.duration}</span>
                        </div>
                      )}
                      {movie.rating && (
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="font-semibold">{movie.rating}/10</span>
                        </div>
                      )}
                      {movie.genre && (
                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">{movie.genre}</Badge>
                      )}
                    </div>

                    {movie.description && (
                      <div className="mb-6">
                        <h3 className="text-xl font-semibold text-white mb-3">Synopsis</h3>
                        <p className="text-gray-300 leading-relaxed">{movie.description}</p>
                      </div>
                    )}

                    <div className="flex gap-4">
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                        <Play className="w-4 h-4 mr-2" />
                        Watch Now
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        Add to Watchlist
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
