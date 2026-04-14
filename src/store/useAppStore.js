import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Navigation
  navOpen: false,
  setNavOpen: (open) => set({ navOpen: open }),
  toggleNav: () => set((s) => ({ navOpen: !s.navOpen })),

  // Active section (for nav highlight)
  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),

  // Reservation modal
  reservationOpen: false,
  setReservationOpen: (open) => set({ reservationOpen: open }),

  // Gallery lightbox
  lightboxImage: null,
  setLightboxImage: (img) => set({ lightboxImage: img }),

  // Concierge (JD)
  conciergeOpen: false,
  setConciergeOpen: (open) => set({ conciergeOpen: open }),
  toggleConcierge: () => set((s) => ({ conciergeOpen: !s.conciergeOpen })),

  // Loader
  loaded: false,
  setLoaded: () => set({ loaded: true }),
}));
