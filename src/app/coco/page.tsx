import type { Metadata } from 'next';
import Image from 'next/image';
import { social } from '@/lib/site';
import styles from '../portfolio.module.css';

const TITLE = "Coco's Gallery";
const DESCRIPTION =
  "A photo archive of Coco, Principal Paw-vestigator and the true mastermind behind all great electrochemical properties.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...social({ title: TITLE, description: DESCRIPTION, path: '/coco/' }),
};

const photos = [
  { src: "/portfolio/coco/1.jpg", title: "Sleeping on duty" },
  { src: "/portfolio/coco/2.jpg", title: "Reviewing thermodynamic derivations" },
  { src: "/portfolio/coco/3.jpg", title: "Barking at non-ideal behavior" },
  { src: "/portfolio/coco/4.jpg", title: "Playtime during cyclic voltammetry" },
  { src: "/portfolio/coco/5.jpg", title: "Morning walk" },
  { src: "/portfolio/coco/6.jpg", title: "Evaluating battery cyclic data" },
];

export default function CocoGallery() {
  return (
    <div className={`${styles.page} ${styles.sections}`}>
      <header>
        <h1 className={styles.pageTitle}>Coco&apos;s Gallery</h1>
        <p className={styles.pageIntro}>
          The official archive of Coco&apos;s cutest moments. Principal Paw-vestigator, stress reliever, and the true mastermind behind all great electrochemical properties.
        </p>
      </header>

      <div className={styles.gallery}>
        {photos.map((photo) => (
          <figure key={photo.src}>
            <Image src={photo.src} alt={photo.title} width={640} height={640} sizes="(max-width: 650px) 50vw, 33vw" />
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
