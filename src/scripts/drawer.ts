export function closeOnBackdrop(drawer: HTMLDialogElement) {
  function outside({ clientX, clientY }: MouseEvent) {
    const { left, right, top, bottom } = drawer.getBoundingClientRect();
    return clientX < left || clientX > right || clientY < top || clientY > bottom;
  }

  let pressedBackdrop = false;
  drawer.addEventListener('pointerdown', (event) => {
    pressedBackdrop = event.target === drawer && outside(event);
  });
  drawer.addEventListener('click', (event) => {
    if (pressedBackdrop && event.target === drawer && outside(event)) drawer.close();
    pressedBackdrop = false;
  });
}
