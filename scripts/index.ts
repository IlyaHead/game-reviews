import '../styles.css';

const addArticleButton = document.querySelector('.add_article-button') as HTMLButtonElement;
const modal = document.querySelector('.modal') as HTMLDivElement;
const overlay = document.querySelector('.modal__overlay') as HTMLDivElement;
const modalContent = document.querySelector('.modal__content') as HTMLDivElement;
const modalCloseButton = document.querySelector('.modal__close') as HTMLButtonElement;
const page = document.querySelector('.page') as HTMLElement;
const gameNameInput = document.querySelector('.modal__input-name') as HTMLInputElement;

function getFocusableElements(): HTMLElement[] {
  return Array.from(
    modal.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
    )
  );
}

function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab') {
    return;
  }

  const elements = getFocusableElements();

  if (elements.length === 0) {
    return;
  }

  const firstElement = elements[0]!;
  const lastElement = elements[elements.length - 1]!;
  const activeElement = document.activeElement;

  if (
    event.shiftKey &&
    activeElement === firstElement
  ) {
    event.preventDefault();
    lastElement.focus();
    return;
  }

  if (
    !event.shiftKey &&
    activeElement === lastElement
  ) {
    event.preventDefault();
    firstElement.focus();
  }
}

function handleModalKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  trapFocus(event);
}

function openModal() {
  modal.classList.add('modal_opened');
  page.classList.add('page_locked');

  gameNameInput.focus();

  document.addEventListener('keydown', handleModalKeydown);
}

function closeModal() {
  modal.classList.remove('modal_opened');
  page.classList.remove('page_locked');

  addArticleButton.focus();

  document.removeEventListener('keydown', handleModalKeydown);
}

addArticleButton.addEventListener('click', openModal);

modalCloseButton.addEventListener('click', closeModal);

overlay.addEventListener('click', closeModal);

modalContent.addEventListener('click', (event) => {
  event.stopPropagation();
});