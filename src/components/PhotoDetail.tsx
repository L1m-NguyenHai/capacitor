import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit3, Shield, Trash2, Calendar, Save, X } from 'lucide-react';
import { Photo } from '../types';

interface PhotoDetailProps {
  photo: Photo | null;
  onClose: () => void;
  onUpdateTitle: (photoId: string, newTitle: string) => Promise<void>;
  onToggleKept: (photoId: string) => Promise<void>;
  onDelete: (photoId: string) => Promise<void>;
}

const PhotoDetail: React.FC<PhotoDetailProps> = ({
  photo,
  onClose,
  onUpdateTitle,
  onToggleKept,
  onDelete,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!photo) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleEditTitle = () => {
    setEditTitle(photo.title);
    setIsEditingTitle(true);
  };

  const handleSaveTitle = async () => {
    if (!editTitle.trim() || editTitle === photo.title) {
      setIsEditingTitle(false);
      return;
    }

    try {
      setIsLoading(true);
      await onUpdateTitle(photo.id, editTitle.trim());
      setIsEditingTitle(false);
    } catch (error) {
      // Error handled by parent
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditingTitle(false);
    setEditTitle('');
  };

  const handleToggleKept = async () => {
    try {
      setIsLoading(true);
      await onToggleKept(photo.id);
    } catch (error) {
      // Error handled by parent
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await onDelete(photo.id);
      onClose();
    } catch (error) {
      // Error handled by parent
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black text-white">
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleToggleKept}
            disabled={isLoading}
            className={`
              p-2 rounded-full transition-colors
              ${photo.kept 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }
            `}
          >
            <Shield className="h-5 w-5" />
          </button>
          
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="p-2 bg-gray-800 text-gray-300 hover:bg-red-600 hover:text-white rounded-full transition-colors"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Photo */}
      <div className="flex-1 flex items-center justify-center bg-black">
        <img
          src={photo.webPath}
          alt={photo.title}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Info Panel */}
      <div className="bg-white p-6 space-y-4">
        {/* Title */}
        <div>
          {isEditingTitle ? (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 text-xl font-bold text-gray-900 border-b-2 border-blue-500 bg-transparent outline-none"
                autoFocus
              />
              <button
                onClick={handleSaveTitle}
                disabled={isLoading}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              >
                <Save className="h-5 w-5" />
              </button>
              <button
                onClick={handleCancelEdit}
                disabled={isLoading}
                className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-900">{photo.title}</h1>
              <button
                onClick={handleEditTitle}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Edit3 className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(photo.createdAt)}</span>
          </div>
          
          {photo.kept && (
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <Shield className="h-4 w-4" />
              <span className="font-medium">Kept</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PhotoDetail;
