import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {type Note } from "../features/notes/types";
import { addNote, updateNote } from "../features/notes/notesSlice";

const schema = z.object({
    title: z.string().min(3, "Title is too short"),
    content: z.string().min(10, "Content must be at least 10 chars"),
    category: z.string().optional()
})

type FormValues = z.infer<typeof schema>;

export default function NoteForm({ mode }: { mode: "create" | "edit" }) {
    const { id } = useParams()
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const existing = useAppSelector((s) => s.notes.items.find((n) => n.id === id))

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: mode === "edit" && existing ? {
            title: existing.title,
            content: existing.content,
            category: existing.category ?? "",
        } : {}
    })

    function onSubmit(data: FormValues) {
        if (mode === "create") {
            const now = new Date().toISOString()
            const note: Note = {
                id: crypto.randomUUID(),
                title: data.title,
                content: data.content,
                category: data.category,
                createdAt: now,
                updatedAt: now,
            };
            dispatch(addNote(note))
            navigate("/notes")
        } else if (mode === "edit" && existing) {
            const updated: Note = {
                ...existing,
                ...data,
                updatedAt: new Date().toISOString()
            }
            dispatch(updateNote(updated))
            navigate(`/notes/${existing.id}`)
        }
    }

    return (
        <div className="max-w-xl space-y-4">
            <h1 className="text-2xl font-bold">
                {mode === "create" ? "New Note" : "Edit Note"}
            </h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="block text-sm mb-1">Title</label>
                    <input {...register("title")} className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2" />
                    {errors.title && (
                        <p className="text-xs text-red-400">{errors.title.message}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm mb-1">Content</label>
                    <textarea
                        rows={6}
                        {...register("content")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2"
                    />
                    {errors.content && (
                        <p className="text-xs text-red-400">{errors.content.message}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm mb-1">Category (optional)</label>
                    <input
                        {...register("category")}
                        className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-emerald-500 text-slate-950 px-4 py-2 rounded-md text-sm"
                >
                    {mode === "create" ? "Create" : "Save changes"}
                </button>
            </form>
        </div>
    )
}