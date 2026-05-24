export const PAGE_SIZE_OPTIONS = [25, 50, 100, 200] as const;

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number];
