"use client";

import Link from 'next/link';
import { FileText, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <FileText size={20} color="white" />
                            </div>
                            <span className={styles.logoText}>NoteShare</span>
                        </Link>
                        <p className={styles.tagline}>
                            Making note-taking collaborative and accessible for students everywhere.
                        </p>
                        <div className={styles.socials}>
                            <a href="#" className={styles.socialLink}><Github size={20} /></a>
                            <a href="#" className={styles.socialLink}><Twitter size={20} /></a>
                            <a href="#" className={styles.socialLink}><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className={styles.linkGroup}>
                        <h4 className={styles.groupTitle}>Product</h4>
                        <Link href="#features">Features</Link>
                        <Link href="#how-it-works">How it Works</Link>
                        <Link href="/pricing">Pricing</Link>
                    </div>

                    <div className={styles.linkGroup}>
                        <h4 className={styles.groupTitle}>Resources</h4>
                        <Link href="/blog">Blog</Link>
                        <Link href="/guides">Study Guides</Link>
                        <Link href="/community">Community</Link>
                    </div>

                    <div className={styles.linkGroup}>
                        <h4 className={styles.groupTitle}>Legal</h4>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© {new Date().getFullYear()} NoteShare. All rights Reserved. By Shaik Jalal Khaja Mohiddin</p>
                </div>
            </div>
        </footer>
    );
}
