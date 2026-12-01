import { useState, useCallback, useRef } from 'react';

/**
 * useProjectModal Hook
 * 
 * Manages the open/close state and selected project for
 * the project detail modal.
 * 
 * Usage:
 *   const { isOpen, selectedProject, openModal, closeModal } = useProjectModal();
 */

export function useProjectModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  // Element that had focus when the modal opened, so focus can return to it on close
  const openerRef = useRef(null);

  const openModal = useCallback((project) => {
    openerRef.current = document.activeElement;
    setSelectedProject(project);
    setIsOpen(true);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Restore body scroll
    document.body.style.overflow = '';
    // Return focus to the card (or other element) that opened the modal
    openerRef.current?.focus?.();
    openerRef.current = null;
    // Delay clearing project data for exit animation
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  return {
    isOpen,
    selectedProject,
    openModal,
    closeModal,
  };
}

export default useProjectModal;
