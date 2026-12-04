export function closeOnBackdrop(drawer: HTMLDialogElement) {
  function outside({ clientX, clientY }: PointerEvent) {
    const { left, right, top, bottom } = drawer.getBoundingClientRect();
    return clientX < left || clientX > right || clientY < top || clientY > bottom;
  }

  const backdropPointers = new Set<number>();
  drawer.addEventListener('pointerdown', (event) => {
    if (event.button === 0 && event.target === drawer && outside(event)) {
      backdropPointers.add(event.pointerId);
    } else {
      backdropPointers.delete(event.pointerId);
    }
  });
  drawer.addEventListener('pointerup', (event) => {
    if (backdropPointers.delete(event.pointerId) && event.target === drawer && outside(event)) {
      drawer.close();
    }
  });
  drawer.addEventListener('pointercancel', (event) => backdropPointers.delete(event.pointerId));
  drawer.addEventListener('close', () => backdropPointers.clear());
}
