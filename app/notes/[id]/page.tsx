import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchNoteById } from "@/lib/api";
import css from "../NoteDetails.module.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://notehub.vercel.app";

type Params = {
  id: string;
};

type Props = {
  params: Promise<Params> | Params;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const note = await fetchNoteById(id);
    const description =
      note.content?.slice(0, 120).trim() || "Detailed view of the selected note.";

    return {
      title: `${note.title} | NoteHub`,
      description,
      alternates: {
        canonical: `${siteUrl}/notes/${id}`,
      },
      openGraph: {
        title: `${note.title} | NoteHub`,
        description,
        url: `${siteUrl}/notes/${id}`,
        images: ["https://ac.goit.global/fullstack/react/notehub-og-meta.jpg"],
      },
    };
  } catch {
    return {
      title: "Note not found | NoteHub",
      description: "The requested note does not exist.",
      alternates: {
        canonical: `${siteUrl}/notes/${id}`,
      },
      openGraph: {
        title: "Note not found | NoteHub",
        description: "The requested note does not exist.",
        url: `${siteUrl}/notes/${id}`,
        images: ["https://ac.goit.global/fullstack/react/notehub-og-meta.jpg"],
      },
    };
  }
}

export default async function NoteDetailsPage({ params }: Props) {
  const { id } = await params;

  try {
    const note = await fetchNoteById(id);

    return (
      <main className={css.main}>
        <div className={css.container}>
          <article className={css.item}>
            <div className={css.header}>
              <h2>{note.title}</h2>
              <span className={css.tag}>{note.tag}</span>
            </div>
            <p className={css.content}>{note.content}</p>
            <p className={css.date}>Created: {formatDate(note.createdAt)}</p>
          </article>
        </div>
      </main>
    );
  } catch (error) {
    notFound();
  }
}
