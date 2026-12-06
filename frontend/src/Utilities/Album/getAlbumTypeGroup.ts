const PRIMARY_TYPE_ORDER = ['Album', 'EP', 'Single', 'Broadcast', 'Other'];

export interface AlbumTypeGroup {
  primaryType: string;
  secondaryTypes: string[];
  label: string;
}

export function getNormalizedSecondaryTypes(
  secondaryTypes?: string[]
): string[] {
  if (!Array.isArray(secondaryTypes)) {
    return [];
  }

  const filtered = secondaryTypes.filter(
    (type) => Boolean(type) && type !== 'Studio'
  );

  return Array.from(new Set(filtered)).sort((a, b) => a.localeCompare(b));
}

export function getAlbumTypeGroupLabel(
  albumType: string,
  secondaryTypes?: string[]
): string {
  const normalizedSecondaryTypes = getNormalizedSecondaryTypes(secondaryTypes);

  if (!normalizedSecondaryTypes.length) {
    return albumType;
  }

  return `${albumType} - ${normalizedSecondaryTypes.join(', ')}`;
}

export function compareAlbumTypeGroups(
  a: AlbumTypeGroup,
  b: AlbumTypeGroup
): number {
  const aPrimaryIndex = PRIMARY_TYPE_ORDER.indexOf(a.primaryType);
  const bPrimaryIndex = PRIMARY_TYPE_ORDER.indexOf(b.primaryType);

  if (aPrimaryIndex !== bPrimaryIndex) {
    if (aPrimaryIndex === -1) {
      return 1;
    }

    if (bPrimaryIndex === -1) {
      return -1;
    }

    return aPrimaryIndex - bPrimaryIndex;
  }

  if (a.primaryType !== b.primaryType) {
    return a.primaryType.localeCompare(b.primaryType);
  }

  if (a.secondaryTypes.length === 0 && b.secondaryTypes.length > 0) {
    return -1;
  }

  if (a.secondaryTypes.length > 0 && b.secondaryTypes.length === 0) {
    return 1;
  }

  return a.label.localeCompare(b.label);
}

function getAlbumTypeGroup(album: {
  albumType: string;
  secondaryTypes?: string[];
}): AlbumTypeGroup {
  const primaryType = album.albumType || 'Other';
  const secondaryTypes = getNormalizedSecondaryTypes(album.secondaryTypes);
  const label = getAlbumTypeGroupLabel(primaryType, secondaryTypes);

  return {
    primaryType,
    secondaryTypes,
    label,
  };
}

export default getAlbumTypeGroup;
