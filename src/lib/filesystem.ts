import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

export async function savePhoto(webPath: string, fileName: string): Promise<string> {
  // Convert webPath to base64
  const response = await fetch(webPath);
  const blob = await response.blob();
  const base64Data = await convertBlobToBase64(blob) as string;
  
  const savedFile = await Filesystem.writeFile({
    path: fileName,
    data: base64Data,
    directory: Directory.Data,
  });

  return savedFile.uri;
}

export async function deletePhoto(filePath: string): Promise<void> {
  const fileName = filePath.split('/').pop() || '';
  await Filesystem.deleteFile({
    path: fileName,
    directory: Directory.Data,
  });
}

export async function fileExists(filePath: string): Promise<boolean> {
  try {
    const fileName = filePath.split('/').pop() || '';
    await Filesystem.stat({
      path: fileName,
      directory: Directory.Data,
    });
    return true;
  } catch (error) {
    return false;
  }
}

function convertBlobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.readAsDataURL(blob);
  });
}