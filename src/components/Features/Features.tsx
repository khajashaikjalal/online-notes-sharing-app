"use client";

import { Zap, Shield, Share2, Search, Smartphone, Users } from 'lucide-react';
import styles from './Features.module.css';

const features = [
    {
        icon: <Zap size={24} />,
        title: "Lightning Fast",
        description: "Create and organize your notes in seconds with our optimized editor.",
        color: "#F59E0B"
    },
    {
        icon: <Shield size={24} />,
        title: "Secure Storage",
        description: "Your data is encrypted and backed up safely in the cloud with Firebase.",
        color: "#10B981"
    },
    {
        icon: <Share2 size={24} />,
        title: "Easy Sharing",
        description: "Share your notes with classmates or publically with just one click.",
        color: "#3B82F6"
    },
    {
        icon: <Search size={24} />,
        title: "Global Search",
        description: "Find exactly what you need across all your notes instantly.",
        color: "#8B5CF6"
    },
    {
        icon: <Smartphone size={24} />,
        title: "Mobile Ready",
        description: "Access your notes on the go from any device with our responsive design.",
        color: "#EF4444"
    },
    {
        icon: <Users size={24} />,
        title: "Collaborative",
        description: "Learn together by sharing knowledge and study guides with your peers.",
        color: "#EC4899"
    }
];

export default function Features() {
    return (
        <section id="features" className={styles.features}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.subtitle}>Our Features</h2>
                    <h3 className={styles.title}>Everything you need to <span className={styles.highlight}>succeed</span></h3>
                    <p className={styles.description}>
                        NoteShare provides a powerful suite of tools designed specifically for students and educators.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div
                                className={styles.iconWrapper}
                                style={{ '--feature-color': feature.color } as any}
                            >
                                {feature.icon}
                            </div>
                            <h4 className={styles.cardTitle}>{feature.title}</h4>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
