"use client";

import Link from 'next/link';
import { FileText, LogIn, LayoutDashboard } from 'lucide-react';
import Button from '../ui/Button';
import styles from './Navbar.module.css';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
    const { user } = useAuth();

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <div className={styles.logoIcon}>
                        <FileText size={24} color="white" />
                    </div>
                    <span className={styles.logoText}>NoteShare</span>
                </Link>

                <div className={styles.links}>
                    <Link href="#features">Features</Link>
                    <Link href="#how-it-works">How It Works</Link>
                    <Link href="#testimonials">Testimonials</Link>
                </div>

                <div className={styles.actions}>
                    {user ? (
                        <Link href="/dashboard">
                            <Button variant="primary" size="sm">
                                <LayoutDashboard size={16} style={{ marginRight: 8 }} />
                                Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost" size="sm">Log In</Button>
                            </Link>
                            <Link href="/signup">
                                <Button variant="primary" size="sm">Get Started</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
