import Essay, { Point } from '@/components/Essay';
import { postMetadata } from '@/lib/site';

const SLUG = 'academic-transition';

export const metadata = postMetadata(SLUG);

export default function AcademicTransitionPost() {
  return (
    <Essay slug={SLUG}>
      <p>
        I started my doctoral study at UNIST, and most of my work there was on electrocatalysis. I studied organic and inorganic hybrid catalysts, published papers with my colleagues, and presented the results at conferences. At that time, I mostly cared about kinetic outcomes. How can we optimize the reaction pathway? How can we change the binding energies to get around the linear scaling relationships (LSRs)?
      </p>
      <p>
        I enjoyed that time. However, as the research went on, I became more curious about another question. Many factors work at the same time at the interface between a solid conductor and an electrolyte. Which factor is responsible for which phenomenon? I wanted to separate them.
      </p>

      <h2>The 2024 Gordon Research Conference</h2>
      <p>
        The turning point was the 2024 Gordon Research Conference (GRC) on Electrochemistry. There I saw frontier research and the foundations behind it, and I also saw the limits of the conventional models I was using. I realized that evaluating a half-cell reaction or reporting a catalytic trend was not enough. The harder question was what exactly we observe, and whether we can write the measured quantities as separable variables in a rigorous framework.
      </p>
      <p>
        Some personal experiences around that time also gave me a chance to think about myself. So I decided to change my direction, and I later joined Prof. Stephen Dongmin Kang’s lab. I think his framework has the physicochemical rigor that I had been looking for (without really knowing it).
      </p>
      <p>
        Now I want to know why a certain behavior occurs, and when it starts to deviate from our simple assumptions and dilute limits.
      </p>
      <Point>
        <p>
          Before, I wanted to make a better electrode. Today, I want to understand the physical and thermodynamic principles that decide how it behaves.
        </p>
      </Point>

      <h2>What I will write here</h2>
      <p>
        I will use this blog as an open space for my questions, hypotheses, and thoughts on electrochemical systems. The next essay starts from one simple difference between electrocatalysis and batteries.
      </p>
    </Essay>
  );
}
