const reelImages = import.meta.glob<string>("/src/assets/reels/*.jpg", {
  eager: true,
  import: "default",
});

const photoImages = import.meta.glob<string>("/src/assets/fotos/*.jpg", {
  eager: true,
  import: "default",
});

export function reelImage(id: string) {
  return reelImages[`/src/assets/reels/${id}.jpg`];
}

export function photo(id: string) {
  return photoImages[`/src/assets/fotos/${id}.jpg`];
}
