import { Trash2, Shield, Calendar } from "lucide-react";
import type { Photo } from "../types";

interface PhotoCardProps {
  photo: Photo;
  onDelete: () => void;
  onClick: () => void;
}

export function PhotoCard({ photo, onDelete, onClick }: PhotoCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer">
      {/* Photo */}
      <div
        className="aspect-square bg-gray-200 overflow-hidden"
        onClick={onClick}
      >
        <img
          src={photo.webPath}
          alt={photo.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 flex-1 line-clamp-2">
            {photo.title}
          </h3>
          {photo.kept && (
            <Shield className="h-4 w-4 text-green-500 ml-2 flex-shrink-0" />
          )}
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{formatDate(photo.createdAt)}</span>
        </div>
        <button
          onClick={onDelete}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center text-sm"
        >
          <Trash2 className="h-4 w-4 mr-1" /> Delete
        </button>
      </div>
    </div>
  );
}
