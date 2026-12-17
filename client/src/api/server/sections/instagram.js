import "server-only";

import { getHomePage } from "@/services/home.service";
import { getInstagramPosts } from "@/services/social.service";

/** Data for GET /api/home (Strapi → Instagram Post, texts from Home Page). */
export async function loadInstagram() {
  const [home, posts] = await Promise.all([getHomePage(), getInstagramPosts()]);
  return { heading: home.instagramSection, card: home.instagramBlock, posts };
}
