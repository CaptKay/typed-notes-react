
import { Link } from "react-router-dom";
import type { Note } from "../features/notes/types";

export default function NoteCard({ note }: { note: Note }) {
    return (
        <article className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-2">
            <h2 className="text-lg font-semibold line-clamp-1">{note.title}</h2>
            <p className="text-sm text-slate-400 line-clamp-2">{note.content}</p>
            <Link to={`/notes/${note.id}`} className="text-xs text-emerald-300 hover:text-emerald-200">
                View →
            </Link>
        </article>
    )
}