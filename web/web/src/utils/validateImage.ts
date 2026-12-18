// Formats the main vision AI models accept.
export const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
export const ALLOWED_TYPES_TEXT = 'PNG, JPG, WebP or GIF';
export const MAX_SIZE_MB = 10;

/** Returns an error message for the user, or null if the file is fine. */
export function validateImage(file: File | null): string | null {
  if (!file) {
    return 'Choose an image file to continue.';
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return `${file.name} is not a supported image. Choose a ${ALLOWED_TYPES_TEXT} file.`;
  }
  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    return `${file.name} is larger than ${MAX_SIZE_MB} MB. Choose a smaller image.`;
  }
  return null;
}
