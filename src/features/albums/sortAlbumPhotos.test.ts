import { describe, expect, it } from 'vitest';
import type { Photo } from '../../domain/library/types';
import { sortAlbumPhotos } from './sortAlbumPhotos';

function createPhoto(
  id: string,
  createdAt: string,
  takenAt: string | null
): Photo {
  return {
    id,
    libraryId: 'library-1',
    albumIds: ['album-1'],
    originalName: `${id}.jpg`,
    storagePath: id,
    thumbnailPath: null,
    status: 'ready',
    metadata: {
      width: 100,
      height: 100,
      mimeType: 'image/jpeg',
      sizeBytes: 100,
      takenAt,
      location: null,
      cameraMake: null,
      cameraModel: null,
    },
    createdAt,
    updatedAt: createdAt,
    isFavorite: false,
    tags: [],
    rating: 0,
    flag: null,
    colorLabel: null,
  };
}

describe('sortAlbumPhotos', () => {
  it('sorts newest capture first, falling back to upload time', () => {
    const photos = [
      createPhoto('upload-fallback', '2026-03-03T10:00:00.000Z', null),
      createPhoto('capture-newest', '2026-03-01T10:00:00.000Z', '2026-03-04T10:00:00.000Z'),
      createPhoto('capture-older', '2026-03-05T10:00:00.000Z', '2026-03-02T10:00:00.000Z'),
    ];

    expect(sortAlbumPhotos(photos).map((photo) => photo.id)).toEqual([
      'capture-newest',
      'upload-fallback',
      'capture-older',
    ]);
  });

  it('falls back to upload time when the capture date is invalid without mutating input', () => {
    const photos = [
      createPhoto('later-upload', '2026-03-03T10:00:00.000Z', 'not-a-date'),
      createPhoto('earlier-upload', '2026-03-01T10:00:00.000Z', null),
    ];

    expect(sortAlbumPhotos(photos).map((photo) => photo.id)).toEqual([
      'later-upload',
      'earlier-upload',
    ]);
    expect(photos.map((photo) => photo.id)).toEqual(['later-upload', 'earlier-upload']);
  });
});
