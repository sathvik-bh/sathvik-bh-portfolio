import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';

interface CameraRigProps {
  isMobile: boolean;
  isTablet: boolean;
}

export function CameraRig({ isMobile, isTablet }: CameraRigProps) {
  const { camera } = useThree();

  useEffect(() => {
    if (isMobile) {
      camera.position.set(0, 0.08, 6.2);
    } else if (isTablet) {
      camera.position.set(0, 0.08, 5.75);
    } else {
      camera.position.set(0, 0.08, 5.35);
    }
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, isMobile, isTablet]);

  return null;
}
