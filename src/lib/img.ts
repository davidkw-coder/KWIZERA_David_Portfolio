/** Builds a URL for the preview image service used across the site. */
export function img(prompt: string, size: string = "landscape_4_3"): string {
  return `/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=${size}`;
}
