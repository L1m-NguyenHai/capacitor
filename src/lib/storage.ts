import { Preferences } from '@capacitor/preferences';
import type { Photo } from '../types';

const PHOTOS_KEY = 'photos';

export async function getStoredPhotos(): Promise<Photo[]> {
  try {
    const result = await Preferences.get({ key: PHOTOS_KEY });
    return result.value ? JSON.parse(result.value) : [];
  } catch (error) {
    console.error('Error getting stored photos:', error);
    return [];
  }
}

export async function savePhotosToStorage(photos: Photo[]): Promise<void> {
  try {
    await Preferences.set({
      key: PHOTOS_KEY,
      value: JSON.stringify(photos),
    });
  } catch (error) {
    console.error('Error saving photos to storage:', error);
  }
}

export async function addPhotoToStorage(photo: Photo): Promise<void> {
  const photos = await getStoredPhotos();
  photos.unshift(photo); // Add new photo to the beginning
  await savePhotosToStorage(photos);
}

export async function updatePhotoInStorage(updatedPhoto: Photo): Promise<void> {
  const photos = await getStoredPhotos();
  const index = photos.findIndex(p => p.id === updatedPhoto.id);
  if (index !== -1) {
    photos[index] = updatedPhoto;
    await savePhotosToStorage(photos);
  }
}

export async function removePhotoFromStorage(photoId: string): Promise<void> {
  const photos = await getStoredPhotos();
  const filteredPhotos = photos.filter(p => p.id !== photoId);
  await savePhotosToStorage(filteredPhotos);
}