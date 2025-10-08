import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";

// Show all images on device by opening the photo gallery directly
// Allow user to choose between camera and gallery
export async function takePicture() {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    resultType: CameraResultType.Uri,
    source: CameraSource.Prompt, // User can pick Camera or Photos
  });
  return image;
}
// Permissions are handled by the Camera plugin automatically when needed.

// Permissions are handled by the Camera plugin automatically when needed.
