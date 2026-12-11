// Gallery data — central configuration for the "Life beyond code" section.
// Add items here and place files in `public/images/gallery/`.
// If this array is empty, the section is hidden from the public site.

export interface GalleryImage {
  /** Asset filename in public/images/gallery/ */
  src: string;
  alt: string;
  caption?: string;
  category: 'College Life' | 'Technical Events' | 'Hackathons' | 'Presentations' | 'Adventures' | 'Memories';
}

export const galleryImages: GalleryImage[] = [
  // No genuine gallery photographs exist yet — section stays hidden until added.
];
