import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { loadNotes } from "../features/notes/notesSlice"
import NoteCard from "../components/NoteCard"

export default function NotesList() {
    const dispatch = useAppDispatch()
    const {items, loading} = useAppSelector((s)=>s.notes)

    useEffect(()=>{
        if(!items.length){
            void dispatch(loadNotes())
        }
    },[dispatch, items.length])

    if(loading) return <p>Loading notes...</p>


  return (
    <div className="grid md:grid-cols-2 gap-4">
{items.map((note)=>(
 <NoteCard key={note.id} note={note} />
))}
    </div>
  )
}