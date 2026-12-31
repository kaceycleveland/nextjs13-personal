import { defineQuery } from "next-sanity";
import type {
  AllPostsSummaryQueryResult,
  AllSlugsQueryResult,
} from "../sanity.types";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "../sanity-lib/lib/client";
import { sanityFetch } from "../sanity-lib/lib/live";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

export const imageUrlBuilder = createImageUrlBuilder(client);
export const previewImageUrlBuilder = createImageUrlBuilder(client);

export const slugQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug]{'imageUrl': image.asset->url, ...}`
);
export const getPostBySlug = (slug: string) =>
  sanityFetch({ query: slugQuery, params: { slug } });

const allSlugsQuery = defineQuery(`*[_type == "post"]{slug}`);
export const getPostSlugs = async () => {
  return await client.fetch<AllSlugsQueryResult>(allSlugsQuery);
};

const allPostsSummaryQuery = defineQuery(
  `*[_type == "post"] | order(creationDate desc) {slug,title,image,description,creationDate,lastUpdatedDate,tags}`
);
export const getPostsSummary = async () => {
  return await client.fetch<AllPostsSummaryQueryResult>(allPostsSummaryQuery);
};
