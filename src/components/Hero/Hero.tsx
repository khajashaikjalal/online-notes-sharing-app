import Button from '../ui/Button';
import styles from './Hero.module.css';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.badge}>
                    <span className={styles.dot}></span>
                    Trusted by 10,000+ students worldwide
                </div>

                <h1 className={styles.title}>
                    Share Knowledge,<br />
                    <span className={styles.highlight}>Ace Your Exams</span>
                </h1>

                <p className={styles.description}>
                    A secure platform for students to create, manage, and share academic notes.
                    Collaborate with peers, organize your study materials, and learn smarter together.
                </p>

                <div className={styles.ctaGroup}>
                    <Button variant="primary" size="lg">Start for Free →</Button>
                    <Button variant="secondary" size="lg">See How It Works</Button>
                </div>

                <div className={styles.avatars}>
                    {/* Placeholder for avatars - using simple circles for now if no images available */}
                    <div className={styles.avatarGroup}>
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className={styles.avatarPlaceholder} style={{ backgroundColor: `hsl(${i * 60}, 70%, 80%)` }}></div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
