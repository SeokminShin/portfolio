import type { Metadata } from 'next';
import { social } from '@/lib/site';
import styles from '../portfolio.module.css';

const TITLE = 'Publications';
const DESCRIPTION =
  'Peer-reviewed articles by Seokmin Shin on electrochemical kinetics, CO2 and nitrate electroreduction, oxygen evolution catalysis, and intercalation thermodynamics.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...social({ title: TITLE, description: DESCRIPTION, path: '/publications/' }),
};

// Co-authors are abbreviated to initials, checked against the publisher records
// registered with Crossref. Every author is listed — no elisions.
const pubs = [
  {
    year: "2026",
    items: [
      {
        title: "Charge-Transfer Kinetics of Intercalation Reactions: A Measurement Challenge",
        journal: "ACS Energy Lett.",
        authors: "Y. Choi, H. Kweon, Seokmin Shin, S. D. Kang",
        link: "https://doi.org/10.1021/acsenergylett.6c01178",
      },
    ],
  },
  {
    year: "2024",
    items: [
      {
        title: "Advancements in electrochemical methanol synthesis from CO2: Mechanisms and catalyst developments",
        journal: "Nano Energy",
        authors: "H. Lee, N. Park, T.-H. Kong, S. Kwon, Seokmin Shin, S. G. Cha, E. Lee, J. Cha, S. Sultan, Y. Kwon",
        link: "https://doi.org/10.1016/j.nanoen.2024.110099",
      },
      {
        title: "Direction of Oxygen Evolution Reaction Electrocatalyst Evaluation for an Anion Exchange Membrane CO2 Electrolyzer",
        journal: "EES Catal.",
        authors: "S. Kwon, T.-H. Kong, N. Park, P. Thangavel, H. Lee, Seokmin Shin, J. Cha, Y. Kwon",
        link: "https://doi.org/10.1039/D3EY00314K",
      },
    ],
  },
  {
    year: "2023",
    items: [
      {
        title: "Copper With an Atomic-scale Spacing for Efficient Electrocatalytic Co-reduction of Carbon Dioxide and Nitrate to Urea",
        journal: "Energy Environ. Sci.",
        authors: "Seokmin Shin, S. Sultan, Z.-X. Chen, H. Lee, H. Choi, T.-U. Wi, C. Park, T. Kim, C. Lee, J. Jeong, H. Shin, T.-H. Kim, H. Ju, H. C. Yoon, H.-K. Song, H.-W. Lee, M.-J. Cheng, Y. Kwon",
        link: "https://doi.org/10.1039/D3EE00008G",
      },
      {
        title: "Selectively Enhanced Electrocatalytic Oxygen Evolution within Nanoscopic Channels Fitting a Specific Reaction Intermediate for Seawater Splitting",
        journal: "Small",
        authors: "Seokmin Shin, T.-U. Wi, T.-H. Kong, C. Park, H. Lee, J. Jeong, E. Lee, S. Yoon, T.-H. Kim, H.-W. Lee, Y. Kwon, H.-K. Song",
        link: "https://doi.org/10.1002/smll.202206918",
      },
      {
        title: "In-Situ Ionomer-Free Catalyst-Coated Membranes for Anion Exchange Membrane Water Electrolyzers",
        journal: "ACS Energy Lett.",
        authors: "T.-H. Kong, P. Thangavel, Seokmin Shin, S. Kwon, H. Choi, H. Lee, N. Park, J.-J. Woo, Y. Kwon",
        link: "https://doi.org/10.1021/acsenergylett.3c01418",
      },
    ],
  },
  {
    year: "2022",
    items: [
      {
        title: "Metal-nitrogen intimacy of the nitrogen-doped ruthenium oxide for facilitating electrochemical hydrogen production",
        journal: "Appl. Catal. B: Environ.",
        authors: "Y. Lee, J. H. Ahn, Seokmin Shin, S.-H. Jung, H.-S. Park, Y.-G. Cho, D.-G. Lee, H. Kong, J. H. Lee, H.-K. Song",
        link: "https://doi.org/10.1016/j.apcatb.2021.120873",
      },
    ],
  },
  {
    year: "2021",
    items: [
      {
        title: "Double activation of oxygen intermediates of oxygen reduction reaction by dual inorganic/organic hybrid electrocatalysts",
        journal: "Nano Energy",
        authors: "D.-G. Lee, S. H. Kim, J. Lee, Seokmin Shin, S. H. Joo, Y. Lee, C. Park, Y. Kwon, S. K. Kwak, H.-K. Song",
        link: "https://doi.org/10.1016/j.nanoen.2021.106048",
      },
      {
        title: "Breaking the Linear Scaling Relationship by a Proton Donor for Improving Electrocatalytic Oxygen Reduction Kinetics",
        journal: "ACS Catal.",
        authors: "D.-G. Lee, S. H. Kim, H. H. Lee, Seokmin Shin, J. Lee, S. H. Joo, Y. Lee, S. K. Kwak, H.-K. Song",
        link: "https://doi.org/10.1021/acscatal.1c02934",
      },
    ],
  },
];

const OWN_NAME = "Seokmin Shin";

function Authors({ names }: { names: string }) {
  const [before, after] = names.split(OWN_NAME);
  return <>{before}<strong>{OWN_NAME}</strong>{after}</>;
}

export default function Publications() {
  return (
    <div className={`${styles.page} ${styles.sections}`}>
      <header>
        <h1 className={styles.pageTitle}>Publications</h1>
        <p className={styles.pageIntro}>
          My peer-reviewed articles. The list is also on{' '}
          <a
            className={styles.inlineLink}
            href="https://scholar.google.com/citations?user=O_j4EIEAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Scholar
          </a>.
        </p>
      </header>

      <div>
        {pubs.map((group) => (
          <section key={group.year} className={styles.yearGroup} aria-labelledby={`year-${group.year}`}>
            <h2 id={`year-${group.year}`}>{group.year}</h2>
            <ul>
              {group.items.map((pub) => (
                <li key={pub.link}>
                  <a href={pub.link} target="_blank" rel="noopener noreferrer">{pub.title}</a>
                  <p><Authors names={pub.authors} /></p>
                  <p className={styles.venue}>{pub.journal}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
