"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import Button from "@/components/ui/Button";
import styles from "../../new/NewNote.module.css"; // Reuse existing styles
import { ArrowLeft, Save } from "lucide-react";

export default function EditNotePage() {
    const { user } = useAuth();
    const router = useRouter();
    const params = useParams();
    const { id } = params;

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isPublic, setIsPublic] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!user || !id) return;

        const fetchNote = async () => {
            try {
                const docRef = doc(db, "notes", id as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists() && docSnap.data().userId === user.uid) {
                    setTitle(docSnap.data().title);
                    setContent(docSnap.data().content);
                    setIsPublic(docSnap.data().isPublic || false);
                } else {
                    // Note doesn't exist or doesn't belong to user
                    router.push("/dashboard");
                }
            } catch (error) {
                console.error("Error fetching note:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [user, id, router]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !id) return;
        if (!title.trim() || !content.trim()) return;

        setSaving(true);
        try {
            const docRef = doc(db, "notes", id as string);
            await updateDoc(docRef, {
                title,
                content,
                isPublic,
                updatedAt: serverTimestamp(),
            });
            router.push("/dashboard");
        } catch (error) {
            console.error("Error updating document: ", error);
            alert("Failed to update note");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className={styles.container}>Loading...</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Button variant="ghost" onClick={() => router.back()} className={styles.backBtn}>
                    <ArrowLeft size={20} /> Back
                </Button>
                <h1>Edit Note</h1>
            </div>

            <form onSubmit={handleSave} className={styles.editor}>
                <input
                    type="text"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={styles.titleInput}
                    required
                />

                <textarea
                    placeholder="Start writing your note here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className={styles.contentInput}
                    required
                />

                <div className={styles.options}>
                    <label className={styles.toggle}>
                        <input
                            type="checkbox"
                            checked={isPublic}
                            onChange={(e) => setIsPublic(e.target.checked)}
                        />
                        <span className={styles.slider}></span>
                        <span className={styles.label}>Make Public</span>
                    </label>
                </div>

                <div className={styles.actions}>
                    <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit" variant="primary" disabled={saving}>
                        <Save size={18} style={{ marginRight: 8 }} />
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
