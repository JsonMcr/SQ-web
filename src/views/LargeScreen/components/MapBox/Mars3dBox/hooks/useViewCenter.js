import { onMounted } from 'vue';

export function useViewCenter(center) {
  const map = inject('mars3dMapInstance');
  const cameraViewRef = ref(null);

  watch(
    () => map.value,
    (mapInstance) => {
      if (mapInstance) {
        cameraViewRef.value = mapInstance.getCameraView();
        mapInstance.setCameraView(center);
      }
    },
    { once: true }
  );

  onMounted(() => {
    if (map.value) {
      cameraViewRef.value = map.value.getCameraView();
      map.value.setCameraView(center);
    }
  });

  onUnmounted(() => {
    map.value?.setCameraView?.(cameraViewRef.value);
  });

  onActivated(() => {
    map.value?.setCameraView?.(center);
  });

  onDeactivated(() => {
    map.value?.setCameraView?.(cameraViewRef.value);
  });
}
