export default function loadMediaPath(path?: string): string {
  if (!path) {
    return '';
  }
  const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL;
  if (!mediaUrl) {
    throw new Error('NEXT_PUBLIC_MEDIA_URL is not defined');
  }
  return `${mediaUrl}${path}`;
}
