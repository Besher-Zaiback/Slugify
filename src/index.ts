export interface SlugifyOptions {
  separator?: string;
}

export function slugify(text: string, options: SlugifyOptions = {}): string {
  if (typeof text !== "string") {
    throw new TypeError("slugify: input must be a string");
  }

  const { separator = "-" } = options;
  const separatorRegex = new RegExp(`${separator}+`, "g");
  const allowedRegex = new RegExp(`[^\\p{L}\\p{N}${separator}]`, "gu");

  return text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, separator)
    .replace(allowedRegex, "")
    .replace(separatorRegex, separator)
    .replace(new RegExp(`^${separator}+|${separator}+$`, "g"), "");
}
