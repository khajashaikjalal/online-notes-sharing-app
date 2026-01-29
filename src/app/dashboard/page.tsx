"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import styles from "./Dashboard.module.css";
import { Plus, BookOpen, LogOut, Edit2, Trash2, Share2 } from "lucide-react";
import { collection, query, where, orderBy, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Note } from "@/types/Note";
import Link from "next/link";

export default function DashboardPage() {
    const { user, loading, signOut } = useAuth();
    const router = useRouter();

    const [notes, setNotes] = useState<Note[]>([]);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.push("/login");
            return;
        }

        const q = query(
            collection(db, "notes"),
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const notesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Note[];
            setNotes(notesData);
            setFetching(false);
        });

        return () => unsubscribe();
    }, [user, loading, router]);

    const handleDelete = async (noteId: string, e: React.MouseEvent) => {
        e.preventDefault();
        if (!confirm("Are you sure you want to delete this note?")) return;

        try {
            await deleteDoc(doc(db, "notes", noteId));
        } catch (error) {
            console.error("Error deleting note:", error);
            alert("Failed to delete note");
        }
    };

    const handleShare = (noteId: string, isPublic: boolean | undefined, e: React.MouseEvent) => {
        e.preventDefault();
        if (!isPublic) {
            alert("This note is private. Edit it and toggle 'Make Public' first.");
            return;
        }
        const url = `${window.location.origin}/note/${noteId}`;
        navigator.clipboard.writeText(url);
        alert("Public link copied to clipboard!");
    };

    if (loading || !user) {
        return <div className={styles.loading}>Loading...</div>;
    }

    return (
        <div className={styles.dashboard}>
            <aside className={styles.sidebar}>
                <div className={styles.userProfile}>
                    <div className={styles.avatar}>
                        {user.displayName?.charAt(0) || user.email?.charAt(0) || "U"}
                    </div>
                    <div className={styles.userInfo}>
                        <p className={styles.userName}>{user.displayName || "Student"}</p>
                        <p className={styles.userEmail}>{user.email}</p>
                    </div>
                </div>

                <nav className={styles.nav}>
                    <a href="#" className={styles.navItem + " " + styles.active}>
                        <BookOpen size={20} /> My Notes
                    </a>
                </nav>

                <button onClick={signOut} className={styles.logoutBtn}>
                    <LogOut size={20} /> Sign Out
                </button>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h1>My Notes</h1>
                    <Link href="/dashboard/new">
                        <Button>
                            <Plus size={20} style={{ marginRight: 8 }} /> New Note
                        </Button>
                    </Link>
                </header>

                <div className={styles.content}>
                    {fetching ? (
                        <div style={{ color: '#999' }}>Loading notes...</div>
                    ) : notes.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>
                                <BookOpen size={48} />
                            </div>
                            <h3>No notes yet</h3>
                            <p>Create your first note to get started studying smarter.</p>
                            <Link href="/dashboard/new">
                                <Button variant="outline" style={{ marginTop: 16 }}>Create Note</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className={styles.notesGrid}>
                            {notes.map((note) => (
                                <div key={note.id} className={styles.noteCard}>
                                    <div className={styles.noteHeader}>
                                        <h3 className={styles.noteTitle}>{note.title}</h3>
                                        <div className={styles.noteActions}>
                                            <button
                                                className={styles.actionBtn}
                                                onClick={(e) => handleShare(note.id!, note.isPublic, e)}
                                                title="Share Public Link"
                                            >
                                                <Share2 size={16} />
                                            </button>
                                            <Link href={`/dashboard/edit/${note.id}`}>
                                                <button className={styles.actionBtn}>
                                                    <Edit2 size={16} />
                                                </button>
                                            </Link>
                                            <button
                                                className={`${styles.actionBtn} ${styles.deleteBtn}`}
                                                onClick={(e) => handleDelete(note.id!, e)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <p className={styles.notePreview}>
                                        {note.content.substring(0, 120)}
                                        {note.content.length > 120 ? "..." : ""}
                                    </p>
                                    <span className={styles.noteDate}>
                                        {note.createdAt?.toDate().toLocaleDateString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
