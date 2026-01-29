"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import Button from "@/components/ui/Button";
import Link from "next/link";
import styles from "./PublicNote.module.css";
import { ArrowLeft, Share2 } from "lucide-react";

export default function PublicNotePage() {
    const params = useParams();
    const router = useRouter();
    const { id } = params;

    // Define state types explicitly
    const [note, setNote] = useState<{ title: string; content: string; createdAt: any; isPublic?: boolean } | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        const fetchNote = async () => {
            try {
                const docRef = doc(db, "notes", id as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    if (data.isPublic) {
                        setNote({
                            title: data.title,
                            content: data.content,
                            createdAt: data.createdAt,
                            isPublic: data.isPublic
                        });
                    } else {
                        setError("This note is private.");
                    }
                } else {
                    setError("Note not found.");
                }
            } catch (err) {
                console.error("Error fetching note:", err);
                setError("Failed to load note.");
            } finally {
                setLoading(false);
            }
        };

        fetchNote();
    }, [id]);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
    };

    if (loading) return <div className={styles.container}><div className={styles.loading}>Loading...</div></div>;

    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.errorCard}>
                    <h2>Access Denied</h2>
                    <p>{error}</p>
                    <Link href="/">
                        <Button variant="primary">Go Home</Button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!note) return null;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.meta}>
                        <span className={styles.date}>
                            {note.createdAt?.toDate ? note.createdAt.toDate().toLocaleDateString() : 'Unknown Date'}
                        </span>
                        <span className={styles.badge}>Public Note</span>
                    </div>
                    <Button variant="ghost" onClick={handleCopyLink} className={styles.shareBtn}>
                        <Share2 size={18} /> Share
                    </Button>
                </div>

                <h1 className={styles.title}>{note.title}</h1>
                <div className={styles.content}>
                    {note.content.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                    ))}
                </div>

                <div className={styles.footer}>
                    <Link href="/">
                        <Button variant="secondary" className={styles.homeBtn}>
                            <ArrowLeft size={16} style={{ marginRight: 8 }} /> Create Your Own Note
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
