/** Leva o foco para a seção do celular depois de uma descida por âncora. */
export function focusPhone(): void {
  const section = document.getElementById('phone');
  section?.focus({ preventScroll: true });
}
