import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import NotesList from "./pages/NotesList";
import NoteForm from "./pages/NoteForm";
import NoteDetail from "./pages/NoteDetail";


export const router = createBrowserRouter([{
    path: "/",
    element: <AppLayout />,
    children: [
        {index: true, element: <Home />},
        {path: "notes", element: <NotesList />},
        {path: "notes/new", element: <NoteForm mode="create" />},
        {path: "notes/:id", element: <NoteDetail />},
        {path: "notes/:id/edit", element: <NoteForm mode="edit" />}
    ]
}])