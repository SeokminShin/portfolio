import Essay, { Aside, Eq, Point } from '@/components/Essay';
import Math from '@/components/Math';
import { postMetadata } from '@/lib/site';

const SLUG = 'potential-we-do-not-measure';

export const metadata = postMetadata(SLUG);

const references = [
  <>Pethica, B. A. “Are electrostatic potentials between regions of different chemical composition measurable? The Gibbs–Guggenheim principle reconsidered, extended and its consequences revisited.” <em>Phys. Chem. Chem. Phys.</em> 9, 6253–6262 (2007).</>,
  <>Huggins, R. A. <em>Advanced Batteries: Materials Science Aspects</em>. Springer (2009).</>,
];

export default function PotentialWeDoNotMeasurePost() {
  return (
    <Essay slug={SLUG} references={references}>
      <Aside>
        <p>
          Before starting this essay, I would like to express my deepest gratitude to <strong>Professor Stephen Dongmin Kang</strong>. I assumed that I “know” electrochemistry, and he taught me the importance of “knowing precisely.” This essay started from that lesson.
        </p>
      </Aside>

      <p>
        In electrochemistry, we always start with a number. A voltmeter shows a voltage. A pH meter gives a potential reading. A battery has an open-circuit voltage, and a Pourbaix diagram is drawn as <Math math="E" /> vs pH.
      </p>
      <p>
        We see these numbers every day, so it is easy to think that electrochemistry is about measuring the electrical potential difference inside matter. I also thought this way. The voltage was an electrical property for me, and thermodynamics was there to explain why it has a certain value.
      </p>
      <p>
        However, the more I studied electrochemical thermodynamics, the less sure I became. What does a voltmeter actually measure? What does an electrode potential refer to? I thought I had answers to both, but I did not.
      </p>

      <h2>The Gibbs–Guggenheim principle</h2>
      <p>
        The principle was first noted by J. Willard Gibbs, and E. A. Guggenheim made it explicit later. It says that we cannot measure the electrical potential difference between two phases of different chemical composition. A better instrument does not help here. The quantity itself cannot be separated by a measurement.
      </p>
      <p>
        To see why, let’s look at the electrochemical potential of a species <Math math="i" /> with charge <Math math="z_i" />.
      </p>
      <Eq math="\tilde{\mu}_i = \mu_i + z_i F \phi" />
      <p>
        We usually read this equation as a chemical part (<Math math="\mu_i" />, such as solvation, bonding, and entropy) plus an electrical part (<Math math="z_iF\phi" />, with the inner potential <Math math="\phi" />). It looks clean and simple.
      </p>
      <p>
        But how can we measure <Math math="\Delta\phi" /> between two different phases? We would have to move a charge from one phase to the other without changing any chemical interaction. No change in solvation, no adsorption, no dispersion. This is not possible, because a real ion always carries its chemistry with it. We can measure the total <Math math="\Delta\tilde{\mu}_i" />. How we split it into two parts is our choice.
      </p>
      <Point>
        <p>
          The total can be measured. The split depends on a model.
        </p>
      </Point>

      <h2>Two metals in contact</h2>
      <p>
        There is a classic example. Take two different metals, isolated from each other. Their Fermi levels are different. When we connect them, electrons move until the Fermi levels become equal. In this process, an internal electrical potential difference can develop between the two metals (this <Math math="\Delta\phi" /> is a part of our model, as I wrote above).
      </p>
      <p>
        Now connect a voltmeter across this contact. The reading is zero.
      </p>
      <p>
        This looks strange at first. But it is natural once we know what a voltmeter reads. It reads the difference in the electrochemical potential of electrons between its two terminals, <Math math="-\Delta\tilde{\mu}_{e^-}/F" />. After the electrons are equilibrated, there is no driving force left (<Math math="\Delta\tilde{\mu}_{e^-} = 0" />). So the reading is zero, whatever we assume for <Math math="\Delta\phi" />.
      </p>

      <h2>Why the test charge does not work in matter</h2>
      <p>
        In vacuum, we define the electric potential with a test charge. We measure the force on the charge, integrate it, and get <Math math="\phi" />. I think this is where our intuition comes from.
      </p>
      <p>
        Inside a liquid or a solid, an ion is not a test charge. It feels many things together:
      </p>
      <ul>
        <li><strong>Solvation</strong>: the solvent molecules around the ion reorient and form a shell.</li>
        <li><strong>Specific adsorption</strong>: the ion can be attracted to a surface by chemical affinity, regardless of the local electric field.</li>
        <li><strong>Short-range correlations</strong>: finite size, ion pairing, and dispersion forces become important at the molecular scale.</li>
      </ul>
      <p>
        So the ion responds to its total environment, and <Math math="\phi" /> is only one part of the description.
      </p>
      <p>
        This also matters when we use a model. A Poisson–Boltzmann type model assumes that ions are distributed by the local electrostatic potential. It works reasonably well in a dilute solution. However, near an interface or in a concentrated electrolyte, the other interactions become large. If we still use the same model, these interactions are hidden inside a modified <Math math="\phi" />. Then we say “the double-layer potential changed,” but what changed may be the whole environment of the ion.
      </p>

      <h2>Back to the battery</h2>
      <p>
        We can read a battery in the same way. The open-circuit voltage <Math math="U" /> does not tell us the electrical potential of <Math math="\text{Li}^+" />. It is the chemical potential difference of neutral lithium between the two electrodes.
      </p>
      <Eq math="U = -\frac{\mu_{\text{Li}}^{\text{cathode}} - \mu_{\text{Li}}^{\text{anode}}}{F}" />
      <p>
        In my earlier essay, I called the battery voltage a compressed thermodynamic message from the material. I still like this expression. When Li enters the host, the chemical state of the host changes, and the chemical potential for the next Li also changes (this is the chemical capacitance). The voltage curve is a record of this change.
      </p>

      <h2>So, should we stop using <Math math="\phi" />?</h2>
      <p>
        I don’t think so. We need <Math math="\phi" /> to write Poisson’s equation, to describe a space charge, and to draw a double layer. It is a very useful tool. We just have to remember that it is a variable in our model. A Galvani potential difference between two different phases has a meaning only together with the model that defines it.
      </p>
      <p>
        The voltage is different. It is what we measure, and it is always <Math math="\Delta\tilde{\mu}_{e^-}" />. In my opinion, keeping these two apart is what “knowing precisely” means for an electrochemist.
      </p>
      <p>
        There is one more familiar number that has the same problem, and that is pH. Is the proton activity that we measure in the lab a true physical state, or is it a convention? I want to write about this in the next essay.
      </p>
    </Essay>
  );
}
