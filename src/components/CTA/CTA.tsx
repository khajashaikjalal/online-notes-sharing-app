"use client";

import Button from '../ui/Button';
import styles from './CTA.module.css';

export default function CTA() {
    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.title}>Ready to transform your <br /> <span className={styles.highlight}>study habits?</span></h2>
                <p className={styles.description}>
                    Join thousands of students who are already sharing and learning together.
                </p>
                <div className={styles.cta}>
                    <Button variant="primary" size="lg">Get Started Now for Free</Button>
                </div>
            </div>
        </section>
    );
}
