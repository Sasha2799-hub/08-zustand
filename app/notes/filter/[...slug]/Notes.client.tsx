"use client";
import { useState } from "react";
import NoteList from "../../../../components/NoteList/NoteList";
import NoteForm from "../../../../components/NoteForm/NoteForm";
import Pagination from "../../../../components/Pagination/Pagination";
import SearchBox from "../../../../components/SearchBox/SearchBox";
import css from "./NotesPages.module.css";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchNotes } from "../../../../lib/api";
import type { NotesResponse } from "../../../../lib/api";
import { useDebounce } from "use-debounce";
import Link from "next/link";
type NotesClientprops = {
  tag?: string;
};
export default function NotesClient({ tag }: NotesClientprops) {
  const [currentPage, setCurrentPage] = useState(1);
  const [value, setValue] = useState("");
  const [debounceValue] = useDebounce(value, 500);

  const { data } = useQuery<NotesResponse>({
    queryKey: ["notes", debounceValue, currentPage, tag],
    queryFn: () => fetchNotes(debounceValue, currentPage, 12, tag),
    placeholderData: keepPreviousData,
  });

  const handleSearchChange = (value: string) => {
    setValue(value);
    setCurrentPage(1);
  };

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 1;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={value} onChange={handleSearchChange} />
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages ?? 1}
            onChange={setCurrentPage}
          />
        )}
        <Link href="/notes/action/create" className={css.button}>Create note +</Link>
      </header>
      <NoteList notes={notes} />
    </div>
  );
}
