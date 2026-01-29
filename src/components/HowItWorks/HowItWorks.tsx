"use client";

import styles from './HowItWorks.module.css';

const steps = [
    {
        number: "01",
        title: "Create Account",
        description: "Sign up in seconds using your email or Google account to start your journey."
    },
    {
        number: "02",
        title: "Write Your Notes",
        description: "Use our clean editor to organize your thoughts and academic materials."
    },
    {
        number: "03",
        title: "Share with Link",
        description: "Toggle on 'Public View' and share your unique note link with anyone, anywhere."
    }
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.subtitle}>Process</h2>
                    <h3 className={styles.title}>How it <span className={styles.highlight}>works</span></h3>
                </div>

                <div className={styles.steps}>
                    {steps.map((step, index) => (
                        <div key={index} className={styles.step}>
                            <div className={styles.numberWrapper}>
                                <span className={styles.number}>{step.number}</span>
                                {index !== steps.length - 1 && <div className={styles.line}></div>}
                            </div>
                            <div className={styles.content}>
                                <h4 className={styles.stepTitle}>{step.title}</h4>
                                <p className={styles.stepDescription}>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
