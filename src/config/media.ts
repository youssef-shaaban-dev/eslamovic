/**
 * ============================================================================
 * CENTRALIZED MEDIA REGISTRY — ESLAMÓVIĆ (إسلام لأعمال البورسلين)
 * ============================================================================
 * To replace temporary assets with the contractor's real photography & videos:
 *   1. Drop your real files into `/public/images/...` or `/public/videos/...`
 *      (or paste verified HTTPS URLs if hosted on a CDN).
 *   2. Update the single path string in this file (`MEDIA_REGISTRY`).
 *   3. No component or page hardcodes image/video URLs outside this file.
 *
 * Logo Slot:
 *   Replace `/public/images/logo.png` directly with your transparent or
 *   navy-backed ER monogram PNG (no phone numbers or social icons baked in).
 * ============================================================================
 */

export const MEDIA_REGISTRY = {
  brand: {
    /** Clean ER monogram logo slot — replace file at public/images/logo.png */
    logo: '/images/logo.png',
  },
  home: {
    /** Hero architectural showcase image (loaded with `priority` for LCP) */
    heroImage: '/images/temp/hero-porcelain.jpg',
    /** Craftsmanship & laser leveling detail photography */
    craftsmanshipImage: '/images/temp/craftsmanship-laser.jpg',
  },
  services: {
    slabs: '/images/temp/hero-porcelain.jpg',
    ceramic: '/images/temp/project-commercial.jpg',
    bathroomsKitchens: '/images/temp/project-bathroom.jpg',
    stairsMiter: '/images/temp/project-stairs.jpg',
    surfacePrep: '/images/temp/craftsmanship-laser.jpg',
  },
  projects: {
    livingCalacatta: '/images/temp/hero-porcelain.jpg',
    bathroomSlate: '/images/temp/project-bathroom.jpg',
    kitchenWaterfall: '/images/temp/project-kitchen.jpg',
    stairsTravertine: '/images/temp/project-stairs.jpg',
    commercialLobby: '/images/temp/project-commercial.jpg',
    laserLevelingSlab: '/images/temp/craftsmanship-laser.jpg',
  },
  videos: {
    /** Short muted showcase clips (replace files in public/videos/temp/ or update paths) */
    livingReel: {
      src: '/videos/temp/interior-showcase-1.mp4',
      poster: '/images/temp/hero-porcelain.jpg',
    },
    terraceSlabReel: {
      src: '/videos/temp/interior-showcase-2.mp4',
      poster: '/images/temp/project-kitchen.jpg',
    },
  },
} as const;
