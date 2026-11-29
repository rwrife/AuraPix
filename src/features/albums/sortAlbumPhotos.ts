import type { Photo } from '../../domain/library/types';

function getPhotoTimestamp(photo: Photo): number {
  const capturedAt = Date.parse(photo.metadata?.takenAt ?? '');
  if (Number.isFinite(capturedAt)) return capturedAt;

  const uploadedAt = Date.parse(photo.createdAt);
  return Number.isFinite(uploadedAt) ? uploadedAt : Number.NEGATIVE_INFINITY;
}

export function sortAlbumPhotos(photos: readonly Photo[]): Photo[] {
  return [...photos].sort((a, b) => getPhotoTimestamp(b) - getPhotoTimestamp(a));
}
