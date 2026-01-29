"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Button from "@/components/ui/Button";
import styles from "./NewNote.module.css";
import { ArrowLeft, Save } from "lucide-react";

export default function NewNotePage() {
    const { user } = useAuth();
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isPublic, setIsPublic] = useState(false);
    const [saving, setSaving] = useState(false);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        if (!title.trim() || !content.trim()) return;

        setSaving(true);
        try {
            await addDoc(collection(db, "notes"), {
                title,
                content,
                userId: user.uid,
                isPublic,
                createdAt: serverTimestamp(),
            });
            router.push("/dashboard");
        } catch (error) {
            console.error("Error adding document: ", error);
            alert("Failed to save note");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Button variant="ghost" onClick={() => router.back()} className={styles.backBtn}>
                    <ArrowLeft size={20} /> Back
                </Button>
                <h1>Create New Note</h1>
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
                        {saving ? "Saving..." : "Save Note"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
