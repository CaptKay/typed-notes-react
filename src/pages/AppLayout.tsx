import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
                <Outlet />
            </main>
            <footer className="text-center text-xs text-slate-500 py-4">
                Typed Notes App • Week 3 Mini Project
            </footer>
        </div>
    )
}