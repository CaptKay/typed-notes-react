import { useParams } from "react-router-dom"
import { useAppSelector } from "../app/hooks"

export default function NoteDetail() {
    const { id } = useParams()
    const note = useAppSelector((s) => s.notes.items.find((n) => n.id === id))

    if (!note) {
        return <p>Note not found.</p>
    }
    return (
        <div className="space-y-3">
            <h1 className="text-2xl font-bold">{note?.title}</h1>
            <p className="text-slate-400 whitespace-pre-line">{note?.content}</p>
            <p className="text-xs text-slate-500">
                Last updated:{" "}
                {note.updatedAt
                    ? new Date(note.updatedAt).toLocaleString()
                    : "not updated yet"}
            </p>
        </div>
    )
}