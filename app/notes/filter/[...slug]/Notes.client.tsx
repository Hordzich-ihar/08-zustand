"use client";

import { useState, type ChangeEvent } from "react";
import { fetchNotes } from "@/lib/api";
import css from "./NotesPage.module.css";
import NoteList from "@/components/NoteList/NoteList";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import { useDebouncedCallback } from "use-debounce";
import { NoteTag } from "@/types/note";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import Link from "next/link";

type Props = {
  tag: NoteTag | undefined;
};

function NotesClient({ tag }: Props) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [query, setQuery] = useState<string>("");

  const { data, isLoading, isFetched } = useQuery({
    queryKey: ["notes", currentPage, query, tag],
    queryFn: () => fetchNotes(query, currentPage, tag),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  const handleQueryChange = useDebouncedCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value);
      setCurrentPage(1);
    },
    500,
  );

  const totalPages = data?.totalPages ?? 1;
  const notes = data?.notes ?? [];
  const hasNotes = notes.length > 0;
  const showEmptyState = isFetched && notes.length === 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox handleSearch={handleQueryChange} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        )}
        <Link className={css.button} href="/notes/action/create">
          Create note +
        </Link>
      </header>
      {isLoading && <p>Loading, please wait...</p>}
      {showEmptyState && <ErrorMessage />}
      {hasNotes && <NoteList notes={notes} />}
    </div>
  );
}

export default NotesClient;
