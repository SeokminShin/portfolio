import Essay, { Aside, Eq, Point } from '@/components/Essay';
import Math from '@/components/Math';
import { postMetadata } from '@/lib/site';

const SLUG = 'ph-convention-architecture';

export const metadata = postMetadata(SLUG);

const references = [
  <>Lewis, G. N. &amp; Randall, M. <em>Thermodynamics and the Free Energy of Chemical Substances</em>. McGraw-Hill (1923).</>,
  <>Guggenheim, E. A. “The conceptions of electrical potential difference between two phases and the individual activities of ions.” <em>J. Phys. Chem.</em> 33, 842–849 (1929).</>,
  <>Buck, R. P. et al. “Measurement of pH. Definition, standards, and procedures (IUPAC Recommendations 2002).” <em>Pure Appl. Chem.</em> 74, 2169–2200 (2002).</>,
  <>Pethica, B. A. “Are electrostatic potentials between regions of different chemical composition measurable? The Gibbs–Guggenheim principle reconsidered, extended and its consequences revisited.” <em>Phys. Chem. Chem. Phys.</em> 9, 6253–6262 (2007).</>,
];

export default function PhConventionArchitecturePost() {
  return (
    <Essay slug={SLUG} references={references}>
      <Aside>
        <p>
          At the end of my last essay, I left a question. A voltmeter does not measure <Math math="\phi" />. It only reports a difference in electrochemical potential. Then what about pH, a number that is even more familiar to us?
        </p>
      </Aside>

      <p>
        A pH meter gives a number. We all learned how to read it before we learned what it means. Seven is neutral, below is acidic, and above is basic. We calibrate the meter with buffer solutions and write the number in our papers without hesitation.
      </p>
      <p>
        However, pH has the same problem as <Math math="\phi" />. I think it is also a good example of how a field can make a trustworthy number from a quantity that is not strictly defined.
      </p>

      <h2>The activity of a single ion</h2>
      <p>
        pH is defined with the activity of the hydrogen ion.
      </p>
      <Eq math="\text{pH} = -\log_{10} a(\text{H}^+)" />
      <p>
        It looks like an ordinary definition. But thermodynamics does not give us the activity of a single ion. In 1923, Lewis and Randall mentioned that it would be of theoretical interest if we could determine it. Six years later, Guggenheim followed the idea of Gibbs and showed why we cannot.
      </p>
      <p>
        The reason is the same as in my last essay. The activity of an ion depends on the electrical state of the phase, and we cannot separate this electrical state from the chemical surroundings of the ion. When a hydrogen ion crosses a phase boundary, solvation, bonding, and electrostatics all change together.
      </p>
      <Eq math="\tilde{\mu}_i = \mu_i + z_i F \phi" />
      <p>
        The split in this equation is our choice, so the activity coefficient of a single ion is also our choice. In the strict thermodynamic sense, the individual ion activity is not a measurable quantity. The IUPAC recommendation in 2002 also says this, and it calls the definition of pH “notional.”
      </p>
      <p>
        Then what is the number on the pH meter?
      </p>

      <h2>A number we agreed on</h2>
      <p>
        This is where the <strong>Bates–Guggenheim convention</strong> comes in. It does not find the “true” activity of the hydrogen ion. It fixes the undetermined part by agreement. After that, anyone who follows the same procedure can get the same number anywhere.
      </p>
      <p>
        I like this approach. The problem of the single-ion activity was not solved. People put it aside and made a convention that is good enough, so that everyone who measures pH is measuring the same thing.
      </p>
      <Point>
        <p>
          pH is the number that a specific cell gives under a specific convention. We can trust it because we agreed on how to measure it.
        </p>
      </Point>

      <h2>Two lineages</h2>
      <p>
        I started to see this pattern in other places in the history of electrochemistry. For me, it is useful to think of two lineages. They study the same systems, but they ask different questions.
      </p>
      <h3>The operationalist lineage</h3>
      <p>
        This one cares about measurability first. What can we determine, and by what convention? It goes from Gibbs, through Guggenheim’s argument on individual ion activities, to the Bates–Guggenheim convention that made pH a usable number. I would also put the recent work on measurement design for batteries and electrolytes here.
      </p>
      <h3>The mechanistic lineage</h3>
      <p>
        This one asks about the microscopic mechanism. It goes from the early charge-transfer picture of Butler, Erdey-Grúz, and Volmer, through Marcus, Hush, and Gerischer, to Chidsey’s experiment on electrode kinetics. Then it continues to proton-coupled electron transfer (PCET), and now to coupled ion–electron transfer (CIET) for battery intercalation.
      </p>
      <p>
        Both lineages use the same words, such as activity, potential, kinetics, and overpotential. However, they are not answering the same question. I think this is one reason why electrochemists in different subfields sometimes misunderstand each other.
      </p>

      <h2>Why this matters for batteries</h2>
      <p>
        Does Butler–Volmer (BV), modified BV, or CIET describe Li-intercalation kinetics correctly? This question belongs to the mechanistic lineage. It asks what happens at the interface when a Li ion and an electron cross together.
      </p>
      <p>
        But in my earlier essay on the measurement challenge, we saw a problem that comes before this. The material stores the product, so the redox potential shifts while we measure (this is where chemical capacitance comes in). We cannot subtract this shift without assuming a model. So we are trying to answer a mechanistic question before we agree on what we can measure.
      </p>
      <p>
        Batteries are not the only case. In electrocatalysis, the Surendranath group has worked on a similar problem. They use tools made for measurability (wireless potentiometry, membrane-separated double cells) to ask mechanistic questions about PCET. The tool comes from one lineage, and the question comes from the other. I find this combination very instructive.
      </p>
      <Point>
        <p>
          pH became a usable number after people agreed on what to define and reproduce. Maybe the “BV versus CIET” question in batteries is one step too early, and we first need our own Bates–Guggenheim moment.
        </p>
      </Point>
      <p>
        What should this convention look like for a Li-intercalation electrode? This is the question I want to spend the next several years on.
      </p>
    </Essay>
  );
}
