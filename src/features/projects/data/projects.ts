import { MEDIA_REGISTRY } from '@/config/media';

export type ProjectCategory =
  | 'porcelain'
  | 'bathrooms'
  | 'living'
  | 'commercial';

export type ProjectMediaType = 'photo' | 'video';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  mediaType: ProjectMediaType;
  /** Preview thumbnail / photo path sourced from MEDIA_REGISTRY */
  imageSrc: string;
  /** Optional video file path when mediaType === 'video' */
  videoSrc?: string;
  /** Video poster fallback sourced from MEDIA_REGISTRY */
  posterSrc?: string;
  /** Translation key under `projects.items.<translationKey>` */
  translationKey:
    | 'calacattaVilla'
    | 'slateSpaBath'
    | 'waterfallKitchen'
    | 'miteredStaircase'
    | 'boutiqueLobby'
    | 'precisionLaserFloor'
    | 'suiteWalkthroughReel'
    | 'terraceSlabsReel';
  /** Format / dimension badge (e.g. "120×240 cm") */
  slabSpec: string;
  featuredOnHome?: boolean;
}

/**
 * Centralized project portfolio list.
 * Swap images/videos in `src/config/media.ts` or add new contractor projects here.
 */
export const PROJECTS_DATA: ReadonlyArray<ProjectItem> = [
  {
    id: 'calacatta-villa',
    category: 'living',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.livingCalacatta,
    translationKey: 'calacattaVilla',
    slabSpec: '120×240 cm',
    featuredOnHome: true,
  },
  {
    id: 'slate-spa-bath',
    category: 'bathrooms',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.bathroomSlate,
    translationKey: 'slateSpaBath',
    slabSpec: '120×260 cm • 45°',
    featuredOnHome: true,
  },
  {
    id: 'waterfall-kitchen',
    category: 'porcelain',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.kitchenWaterfall,
    translationKey: 'waterfallKitchen',
    slabSpec: '160×320 cm',
    featuredOnHome: true,
  },
  {
    id: 'mitered-staircase',
    category: 'porcelain',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.stairsTravertine,
    translationKey: 'miteredStaircase',
    slabSpec: '45° Mitered',
    featuredOnHome: true,
  },
  {
    id: 'boutique-lobby',
    category: 'commercial',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.commercialLobby,
    translationKey: 'boutiqueLobby',
    slabSpec: '120×120 cm',
    featuredOnHome: false,
  },
  {
    id: 'precision-laser-floor',
    category: 'porcelain',
    mediaType: 'photo',
    imageSrc: MEDIA_REGISTRY.projects.laserLevelingSlab,
    translationKey: 'precisionLaserFloor',
    slabSpec: '0.0 mm Lippage',
    featuredOnHome: false,
  },
  {
    id: 'suite-walkthrough-reel',
    category: 'living',
    mediaType: 'video',
    imageSrc: MEDIA_REGISTRY.videos.livingReel.poster,
    videoSrc: MEDIA_REGISTRY.videos.livingReel.src,
    posterSrc: MEDIA_REGISTRY.videos.livingReel.poster,
    translationKey: 'suiteWalkthroughReel',
    slabSpec: 'HD Reel',
    featuredOnHome: false,
  },
  {
    id: 'terrace-slabs-reel',
    category: 'commercial',
    mediaType: 'video',
    imageSrc: MEDIA_REGISTRY.videos.terraceSlabReel.poster,
    videoSrc: MEDIA_REGISTRY.videos.terraceSlabReel.src,
    posterSrc: MEDIA_REGISTRY.videos.terraceSlabReel.poster,
    translationKey: 'terraceSlabsReel',
    slabSpec: 'HD Reel',
    featuredOnHome: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS_DATA.filter(
  (project) => project.featuredOnHome
);
