import React from "react";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import { PhotoCard } from "./PhotoCard";
import { Photo } from "../types";

interface GalleryProps {
  photos: Photo[];
  loading: boolean;
  onAddPhoto: () => void;
  onPhotoClick: (photo: Photo) => void;
  onDeletePhoto: (photo: Photo) => void;
}

const Gallery: React.FC<GalleryProps> = ({
  photos,
  loading,
  onAddPhoto,
  onPhotoClick,
  onDeletePhoto,
  // onToggleKept removed
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Photo Journal</h1>
          <p className="text-gray-600 mt-1">
            {photos.length} {photos.length === 1 ? "photo" : "photos"}
            {photos.filter((p) => p.kept).length > 0 && (
              <span className="text-green-600 ml-2">
                • {photos.filter((p) => p.kept).length} kept
              </span>
            )}
          </p>
        </div>

        <motion.button
          onClick={onAddPhoto}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ImagePlus className="h-6 w-6" />
        </motion.button>
      </div>

      {/* Photos Grid */}
      {photos.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ImagePlus className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No photos yet
          </h3>
          <p className="text-gray-600 mb-6">
            Start building your photo journal by taking your first picture
          </p>
          <motion.button
            onClick={onAddPhoto}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ImagePlus className="h-5 w-5" />
            <span>Add Your First Photo</span>
          </motion.button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <PhotoCard
                photo={photo}
                onClick={() => onPhotoClick(photo)}
                onDelete={() => onDeletePhoto(photo)}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
