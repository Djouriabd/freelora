import type { CameraView } from 'expo-camera';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import { discardFrame } from './api/framePart';

const FRAME_WIDTH = 640;

/** Takes a silent photo and shrinks it so uploads stay quick. */
export async function captureFrame(camera: CameraView): Promise<string> {
  const photo = await camera.takePictureAsync({ quality: 0.6, shutterSound: false });
  try {
    const image = await ImageManipulator.manipulate(photo.uri)
      .resize({ width: FRAME_WIDTH })
      .renderAsync();
    const saved = await image.saveAsync({ compress: 0.7, format: SaveFormat.JPEG });
    return saved.uri;
  } finally {
    discardFrame(photo.uri);
  }
}
