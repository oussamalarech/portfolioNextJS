import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <Image
        src="/profile.jpg"
        alt="My Profile"
        width={150}
        height={150}
        className={styles.profile}
      />
      <h1>Hello, I'm Oussama 👋</h1>
      <p>Frontend Developer | React | Next.js</p>
    </main>
  );
}
