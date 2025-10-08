import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Gallery from './components/Gallery';
import AddPhotoSheet from './components/AddPhotoSheet';
import PhotoDetail from './components/PhotoDetail';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { usePhotos } from './hooks/usePhotos';
import { useToast } from './hooks/useToast';
import { Photo } from './types';

function App() {
  const {
    photos,
    loading,
    error,
    addPhoto,
    updatePhoto,
    deletePhoto,
    toggleKept,
    clearError,
  } = usePhotos();
  
  const { toasts, showToast, removeToast } = useToast();
  
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    destructive?: boolean;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    destructive: false,
  });
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);

  // Clear error when it changes
  React.useEffect(() => {
    if (error) {
      showToast(error, 'error');
      clearError();
    }
  }, [error, showToast, clearError]);

  const handleAddPhoto = async (title: string) => {
    try {
      setIsAddingPhoto(true);
      await addPhoto(title);
      showToast('Photo added successfully!', 'success');
    } catch (error) {
      // Error already handled by usePhotos
    } finally {
      setIsAddingPhoto(false);
    }
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const handleDeletePhoto = (photo: Photo) => {
    const isKept = photo.kept;
    
    setConfirmDialog({
      isOpen: true,
      title: isKept ? 'Delete Kept Photo?' : 'Delete Photo?',
      message: isKept 
        ? `"${photo.title}" is marked as kept. Are you sure you want to permanently delete it?`
        : `Are you sure you want to permanently delete "${photo.title}"?`,
      destructive: true,
      onConfirm: async () => {
        try {
          await deletePhoto(photo.id);
          showToast('Photo deleted', 'info');
        } catch (error) {
          // Error already handled by usePhotos
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleToggleKept = async (photo: Photo) => {
    try {
      await toggleKept(photo.id);
      const message = photo.kept ? 'Removed from kept photos' : 'Added to kept photos';
      showToast(message, 'success');
    } catch (error) {
      // Error already handled by usePhotos
    }
  };

  const handleUpdateTitle = async (photoId: string, newTitle: string) => {
    try {
      await updatePhoto(photoId, { title: newTitle });
      showToast('Title updated', 'success');
      
      // Update selected photo if it's the one being edited
      if (selectedPhoto?.id === photoId) {
        setSelectedPhoto(prev => prev ? { ...prev, title: newTitle } : null);
      }
    } catch (error) {
      // Error already handled by usePhotos
    }
  };

  const handleDetailToggleKept = async (photoId: string) => {
    const photo = photos.find(p => p.id === photoId);
    if (!photo) return;
    
    try {
      await toggleKept(photoId);
      const message = photo.kept ? 'Removed from kept photos' : 'Added to kept photos';
      showToast(message, 'success');
      
      // Update selected photo
      if (selectedPhoto?.id === photoId) {
        setSelectedPhoto(prev => prev ? { ...prev, kept: !prev.kept } : null);
      }
    } catch (error) {
      // Error already handled by usePhotos
    }
  };

  const handleDetailDelete = async (photoId: string) => {
    const photo = photos.find(p => p.id === photoId);
    if (!photo) return;
    
    const isKept = photo.kept;
    
    setConfirmDialog({
      isOpen: true,
      title: isKept ? 'Delete Kept Photo?' : 'Delete Photo?',
      message: isKept 
        ? `"${photo.title}" is marked as kept. Are you sure you want to permanently delete it?`
        : `Are you sure you want to permanently delete "${photo.title}"?`,
      destructive: true,
      onConfirm: async () => {
        try {
          await deletePhoto(photoId);
          showToast('Photo deleted', 'info');
          setSelectedPhoto(null);
        } catch (error) {
          // Error already handled by usePhotos
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Gallery
          photos={photos}
          loading={loading}
          onAddPhoto={() => setShowAddSheet(true)}
          onPhotoClick={handlePhotoClick}
          onDeletePhoto={handleDeletePhoto}
          onToggleKept={handleToggleKept}
        />
      </div>

      {/* Add Photo Sheet */}
      <AddPhotoSheet
        isOpen={showAddSheet}
        isLoading={isAddingPhoto}
        onClose={() => setShowAddSheet(false)}
        onAddPhoto={handleAddPhoto}
      />

      {/* Photo Detail */}
      <AnimatePresence>
        {selectedPhoto && (
          <PhotoDetail
            photo={selectedPhoto}
            onClose={() => setSelectedPhoto(null)}
            onUpdateTitle={handleUpdateTitle}
            onToggleKept={handleDetailToggleKept}
            onDelete={handleDetailDelete}
          />
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        destructive={confirmDialog.destructive}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;