import { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Photo } from '../types';
import { takePicture } from '../lib/camera';
import { savePhoto, deletePhoto, fileExists } from '../lib/filesystem';
import { getStoredPhotos, addPhotoToStorage, updatePhotoInStorage, removePhotoFromStorage, savePhotosToStorage } from '../lib/storage';

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  // Load photos on mount and validate file existence
  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = useCallback(async () => {
    try {
      setLoading(true);
      const storedPhotos = await getStoredPhotos();
      
      // Validate that files still exist
      const validPhotos: Photo[] = [];
      for (const photo of storedPhotos) {
        const exists = await fileExists(photo.filePath);
        if (exists) {
          validPhotos.push(photo);
        }
      }

      // Update storage if some photos were invalid
      if (validPhotos.length !== storedPhotos.length) {
        await savePhotosToStorage(validPhotos);
      }

      setPhotos(validPhotos);
    } catch (error) {
      console.error('Error loading photos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Use static import for savePhotosToStorage

  const addPhoto = useCallback(async (title: string) => {
    try {
      // Permissions are handled automatically by the Camera plugin

      // Take picture
      const image = await takePicture();
      if (!image.webPath) {
        throw new Error('Failed to capture image');
      }

      // Generate unique filename and save
      const fileName = `photo_${Date.now()}.jpg`;
      const filePath = await savePhoto(image.webPath, fileName);

      // Create photo object
      const newPhoto: Photo = {
        id: uuidv4(),
        title,
        filePath,
        webPath: image.webPath,
        createdAt: new Date().toISOString(),
        kept: false,
      };

      // Save to storage and update state
      await addPhotoToStorage(newPhoto);
      setPhotos(prevPhotos => [newPhoto, ...prevPhotos]);

      return newPhoto;
    } catch (error) {
      console.error('Error adding photo:', error);
      throw error;
    }
  }, []);

  const updatePhoto = useCallback(async (updatedPhoto: Photo) => {
    try {
      await updatePhotoInStorage(updatedPhoto);
      setPhotos(prevPhotos =>
        prevPhotos.map(photo =>
          photo.id === updatedPhoto.id ? updatedPhoto : photo
        )
      );
    } catch (error) {
      console.error('Error updating photo:', error);
      throw error;
    }
  }, []);

  const deletePhotoById = useCallback(async (photoId: string) => {
    try {
      const photo = photos.find(p => p.id === photoId);
      if (!photo) return;

      // Delete file and remove from storage
      await deletePhoto(photo.filePath);
      await removePhotoFromStorage(photoId);
      
      setPhotos(prevPhotos => prevPhotos.filter(p => p.id !== photoId));
    } catch (error) {
      console.error('Error deleting photo:', error);
      throw error;
    }
  }, [photos]);

  const toggleKept = useCallback(async (photoId: string) => {
    const photo = photos.find(p => p.id === photoId);
    if (!photo) return;

    const updatedPhoto = { ...photo, kept: !photo.kept };
    await updatePhoto(updatedPhoto);
    return updatedPhoto.kept;
  }, [photos, updatePhoto]);

  return {
    photos,
    loading,
    addPhoto,
    updatePhoto,
    deletePhoto: deletePhotoById,
    toggleKept,
    refetch: loadPhotos,
  };
}