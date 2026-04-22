import { createApi } from "unsplash-js";

export const unsplash = createApi({
  accessKey: process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY!,
  fetch: fetch,
});

export const PHOTOS = {
  hero:    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&auto=format&fit=crop&q=80",
  product: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&auto=format&fit=crop&q=80",
  explorer: [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&auto=format&fit=crop&q=80",
  ],
  saver: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=600&auto=format&fit=crop&q=80",
};
