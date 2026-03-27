'use client';

import { useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { Toaster } from 'react-hot-toast';

import { fetchNotes, type FetchNotesResponse } from '../lib/api';
import NoteList from '../components/NoteList/NoteList';
import Pagination from '../components/Pagination/Pagination';
import SearchBox from '../components/SearchBox/SearchBox';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import css from './App.module.css';

function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [query, setQuery] = useState<string>('');

  const { data, isLoading, isFetched } = useQuery<FetchNotesResponse>({
    queryKey: ['notes', currentPage, query],
    queryFn: () => fetchNotes(query, currentPage),
    placeholderData: keepPreviousData,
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
  const notesLength = notes.length;
  const hasNotes = notesLength > 0;
  const showEmptyState = isFetched && notesLength === 0;

  return (
    <div className={css.app}>
      <Toaster position="top-right" />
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
      {isLoading && <Loader />}
      {showEmptyState && <ErrorMessage />}
      {hasNotes && <NoteList notes={notes} />}
    </div>
  );
}

export default App;
