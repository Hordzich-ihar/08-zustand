import type { Metadata } from "next";
import { fetchNotes } from "@/lib/api";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import NotesClient from "./Notes.client";
import { NoteTag } from "@/types/note";

type Props = {
  params: Promise<{ slug: string[] }>;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://notehub.vercel.app";

export default async function NotePage({ params: paramsPromise }: Props) {
  const { slug } = await paramsPromise;
  const category = slug?.[0] === "all" ? undefined : (slug?.[0] as NoteTag | undefined);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", category],
    queryFn: () => fetchNotes("", 1, category),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={category} />
    </HydrationBoundary>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = slug?.[0] ?? "all";
  const readableCategory = category === "all" ? "all notes" : `${category} notes`;

  const title = `Notes filtered by ${category} | NoteHub`;
  const description = `Browse ${readableCategory} in NoteHub with applied filters.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/notes/filter/${category}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/notes/filter/${category}`,
      images: ["https://ac.goit.global/fullstack/react/notehub-og-meta.jpg"],
    },
  };
}
