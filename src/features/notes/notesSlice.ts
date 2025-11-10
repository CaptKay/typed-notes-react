import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchNotes } from "./api";
import type { Note } from "./types";

export const loadNotes = createAsyncThunk("notes/load", async()=>{
    const notes = await fetchNotes();
    return notes as Note[];
})

interface NotesState{
    items: Note[]
    loading: boolean
}

const initialState: NotesState = {
    items: [],
    loading: false
}

const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        addNote(state, action: PayloadAction<Note>){
            state.items.unshift(action.payload)
        },
        updateNote(state, action: PayloadAction<Note>){
            const idx = state.items.findIndex((n) => n.id === action.payload.id)
            if(idx !== -1) state.items[idx] = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(loadNotes.pending, (state) => {
            state.loading = true;
        })
        .addCase(loadNotes.fulfilled, (state, action)=>{
            state.loading = false;
            state.items = action.payload;
        })
        .addCase(loadNotes.rejected, (state)=>{
            state.loading = false;
        })
    }
})

export const {addNote, updateNote} = notesSlice.actions
export default notesSlice.reducer