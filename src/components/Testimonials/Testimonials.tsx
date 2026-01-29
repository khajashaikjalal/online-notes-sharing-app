"use client";

import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const reviews = [
    {
        name: "Alex Johnson",
        role: "Computer Science Student",
        quote: "NoteShare has completely changed how I organize my study materials. The sharing feature is 10/10!",
        rating: 5
    },
    {
        name: "Sarah Williams",
        role: "Medical Student",
        quote: "I use it for all my clinical rotations. Being able to access public shared notes from others is incredibly helpful.",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "High School Senior",
        quote: "Cleanest note-taking app I've used. No distractions, just pure productivity and easy sharing.",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.subtitle}>Testimonials</h2>
                    <h3 className={styles.title}>What our <span className={styles.highlight}>students</span> say</h3>
                </div>

                <div className={styles.grid}>
                    {reviews.map((review, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.stars}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--primary-orange)" color="var(--primary-orange)" />
                                ))}
                            </div>
                            <p className={styles.quote}>"{review.quote}"</p>
                            <div className={styles.author}>
                                <div className={styles.info}>
                                    <h4 className={styles.name}>{review.name}</h4>
                                    <p className={styles.role}>{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
