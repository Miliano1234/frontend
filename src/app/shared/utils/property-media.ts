import { House } from '../../core/models/house.model';

const FALLBACK_IMAGES = [
  '/images1/house 1.png',
  '/images1/house 2.png',
  '/images1/house 3.png',
  '/images1/house 4.png',
  '/images1/house 5.png',
  '/images1/house 6.png',
  '/images1/house 7.png',
  '/images1/house 8.png',
  '/images1/house 9.png',
  '/images1/house 1a.png',
  '/images1/house 1b.png',
  '/images1/house 6a.png',
  '/images1/house 6b.png',
];

function imageUrls(house: House): string[] {
  if (!Array.isArray(house.images)) {
    return [];
  }

  return house.images
    .map((image) => image?.image)
    .filter((image): image is string => typeof image === 'string' && image.trim().length > 0);
}

export function propertyImage(house: House, offset = 0): string {
  const images = imageUrls(house);

  if (images.length > offset) {
    return images[offset];
  }

  const safeId = Number.isFinite(house.id) ? house.id : 0;
  return FALLBACK_IMAGES[Math.abs(safeId + offset) % FALLBACK_IMAGES.length];
}

export function propertyGallery(house: House): string[] {
  const images = imageUrls(house);

  if (images.length) {
    return images;
  }

  return [0, 1, 2].map((offset) => propertyImage(house, offset));
}
