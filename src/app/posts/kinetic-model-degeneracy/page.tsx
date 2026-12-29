import Essay, { Aside, Eq, Point } from '@/components/Essay';
import Math from '@/components/Math';
import { postMetadata } from '@/lib/site';

const SLUG = 'kinetic-model-degeneracy';

export const metadata = postMetadata(SLUG);

const references = [
  <>Marcus, R. A. “On the Theory of Oxidation–Reduction Reactions Involving Electron Transfer. I.” <em>J. Chem. Phys.</em> 24, 966–978 (1956).</>,
  <>Chidsey, C. E. D. “Free Energy and Temperature Dependence of Electron Transfer at the Metal–Electrolyte Interface.” <em>Science</em> 251, 919–922 (1991).</>,
  <>Zeng, Y., Smith, R. B., Bai, P. &amp; Bazant, M. Z. “Simple Formula for Marcus–Hush–Chidsey Kinetics.” <em>J. Electroanal. Chem.</em> 735, 77–83 (2014).</>,
  <>Zhang, Y. et al. “Lithium-ion intercalation by coupled ion–electron transfer.” <em>Science</em> 390, eadq2541 (2025).</>,
  <>Bai, P. &amp; Bazant, M. Z. “Charge transfer kinetics at the solid–solid interface in porous electrodes.” <em>Nat. Commun.</em> 5, 3585 (2014).</>,
  <>Bard, A. J. &amp; Faulkner, L. R. <em>Electrochemical Methods: Fundamentals and Applications</em>, 2nd ed. Wiley (2001).</>,
];

export default function KineticModelDegeneracyPost() {
  return (
    <Essay slug={SLUG} references={references}>
      <Aside>
        <p>
          In my last essay, I wrote that we may first need our own Bates–Guggenheim moment before we ask whether Butler–Volmer or CIET is correct at high overpotential. However, I did not explain why the measurement is hard to trust in the first place. This essay is about that.
        </p>
      </Aside>

      <p>
        Plot current against overpotential for almost any electrode reaction, and you will get a familiar shape. It is linear near the origin, it rises into a curve, and at some point it bends toward a plateau. We have all seen this curve in textbooks. Because it is so familiar, it is easy to believe that we can read the mechanism from it.
      </p>
      <p>
        There are several models for the interface: symmetric Butler–Volmer (BV), asymmetric BV, resistance-corrected (“modified”) BV, Marcus–Hush–Chidsey (MHC), and coupled ion–electron transfer (CIET). Near equilibrium, all of them become the same linear equation (I will show this below). They start to differ only at large overpotential. However, mass transport and series resistance can bend the curve there in a similar way. So I think a better instrument alone cannot solve this problem.
      </p>

      <h2>The models we are choosing from</h2>
      <p>
        We often say “BV versus CIET” as if there were only two candidates. In fact, we are choosing from a family of models. All of them start in the same way. We assume a free-energy landscape for the charge-transfer step, and then we calculate a current from it.
      </p>
      <ul>
        <li><strong>Symmetric BV</strong>: the driving force is split 50/50 between the anodic and cathodic barriers.</li>
        <li><strong>Asymmetric BV</strong>: the same idea, but the ratio <Math math="\alpha : (1-\alpha)" /> is fitted.</li>
        <li><strong>Modified (resistance-corrected) BV</strong>: one of the above, after subtracting an assumed series resistance from the applied bias.</li>
        <li><strong>MHC / Gerischer</strong>: a Marcus-type parabolic landscape, integrated over many electronic states of the electrode. With a proper density of states, it can be used for a metal or for a semiconducting oxide like NMC or LCO.</li>
        <li><strong>CIET</strong>: an extension of the MHC formalism, where the electron and the inserting ion transfer together.</li>
      </ul>
      <p>
        Every model here gives us a relation <Math math="i(\eta)" />. Then my question is simple. How much of this curve do we need to see before the models stop agreeing with each other?
      </p>

      <h2>Near equilibrium, they all agree</h2>
      <p>
        Let’s start with the asymmetric BV equation, because we can expand it by hand.
      </p>
      <Eq math="i = i_0\left[\exp\!\left(\dfrac{\alpha F \eta}{RT}\right) - \exp\!\left(-\dfrac{(1-\alpha) F \eta}{RT}\right)\right]" />
      <p>
        With <Math math="x \equiv F\eta / RT" />, this is <Math math="i/i_0 = e^{\alpha x} - e^{-(1-\alpha)x}" />. Now expand each exponential up to second order.
      </p>
      <Eq math="e^{\alpha x} \approx 1 + \alpha x + \dfrac{(\alpha x)^2}{2}, \qquad e^{-(1-\alpha)x} \approx 1 - (1-\alpha)x + \dfrac{[(1-\alpha)x]^2}{2}" />
      <p>
        When we subtract them, the constant terms cancel and the linear terms add up to <Math math="x" />. The quadratic terms give <Math math="(\alpha x)^2 - [(1-\alpha)x]^2 = (2\alpha - 1)x^2" />. So we have
      </p>
      <Eq math="\dfrac{i}{i_0} = x + \dfrac{2\alpha - 1}{2}x^2 + O(x^3)" />
      <p>
        Please look at where <Math math="\alpha" /> appears for the first time. It is in the second-order term. The leading term has no <Math math="\alpha" />.
      </p>
      <Eq math="i \approx i_0 x = \dfrac{F i_0}{RT}\,\eta \equiv \dfrac{\eta}{R_{ct}}, \qquad R_{ct} \equiv \dfrac{RT}{F i_0}" />
      <Point>
        <p>
          The charge-transfer resistance <Math math="R_{ct}" /> from a small-signal EIS measurement has no information about <Math math="\alpha" />.
        </p>
      </Point>
      <p>
        The asymmetry of the barrier comes in only at second order. In that region, double-layer charging, the shift of the redox potential, and noise are already there.
      </p>
      <p>
        MHC gives the same result. Near equilibrium, the MHC current also becomes <Math math="i \approx i_0 F\eta/RT" />, with an effective transfer coefficient of <Math math="1/2" /> (Chidsey, 1991; Zeng et al., 2014). The derivations of BV and MHC are very different. However, a linear <Math math="i\text{-}\eta" /> curve or a small-amplitude EIS measurement cannot tell us which one we are looking at.
      </p>

      <h2>Far from equilibrium, they should differ</h2>
      <p>
        The models do become different far from equilibrium. BV has no upper limit. The exponential keeps growing with <Math math="\eta" />, so the current keeps increasing on a Tafel plot. Marcus theory is different, because the activation energy is a parabola in the driving force.
      </p>
      <Eq math="\Delta G^{\ddagger}(\eta) = \dfrac{(\lambda - F\eta)^2}{4\lambda}" />
      <p>
        Here <Math math="\lambda" /> is the reorganization energy. When <Math math="\eta" /> increases from zero, the barrier becomes smaller, and the curve looks similar to Tafel behavior. At <Math math="F\eta = \lambda" /> the barrier is gone. For an isolated molecular reaction, the barrier grows again after this point and the rate decreases. This is the famous Marcus inverted region.
      </p>
      <p>
        An electrode does not show this decrease, and this was the important point of Chidsey (1991). A metal or a semiconducting oxide has a continuum of electronic states. Even after the barrierless point, some states still have the right energy to react. So the current saturates instead of decreasing. CIET has the same type of saturation because it is built on the MHC formalism. This plateau at large <Math math="\eta" /> is set by <Math math="\lambda" />, and we cannot see it in an EIS spectrum taken at low bias.
      </p>
      <ul>
        <li><strong>BV (symmetric or asymmetric)</strong>: the current has no limit by itself. If a real curve bends, we need another reason for it, usually transport or resistance.</li>
        <li><strong>MHC / Gerischer / CIET</strong>: the curve bends by itself when <Math math="F\eta" /> approaches <Math math="\lambda" />. The bend is a prediction of the mechanism.</li>
      </ul>

      <h2>Two other reasons for the same bend</h2>
      <p>
        So if we see a plateau, can we say that it is Marcus-type kinetics? Unfortunately, two effects that have nothing to do with the mechanism can also bend the curve in a real cell.
      </p>
      <p>
        The first one is mass transport. As <Math math="\eta" /> grows, the reactant at the surface is depleted, and the current approaches a diffusion-limited value. For a film of thickness <Math math="L" />, it is roughly
      </p>
      <Eq math="i_{\text{lim}} \sim \dfrac{nFDc^{*}}{L}" />
      <p>
        This plateau is not related to the reorganization energy. But from the <Math math="i\text{-}\eta" /> curve alone, we cannot know whether it became flat because of <Math math="\lambda" /> or because of <Math math="L" />.
      </p>
      <p>
        The second one is uncompensated resistance. If there is a series resistance between the reference point and the interface, the true overpotential is smaller than the applied one, <Math math="\eta_{\text{true}} = \eta_{\text{applied}} - iR_s" />. At high current, this hides the exponential growth. This is why people use the modified BV. They fit <Math math="R_s" /> together with <Math math="i_0" /> and <Math math="\alpha" />, and remove its effect before reporting the kinetics.
      </p>
      <p>
        I used to think of this correction as a way of cleaning the data before the real kinetic question. I don’t think so anymore. If <Math math="R_s" /> is a free parameter, the problem just moves to another place. A bent curve can now be explained by a real <Math math="\lambda" />, a real diffusion length <Math math="L" />, an assumed <Math math="R_s" />, or some combination of them. In my opinion, the modified BV is one more candidate in the family, next to CIET.
      </p>

      <h2>Counting what we can solve</h2>
      <p>
        We can also see this as a counting problem. A real <Math math="i\text{-}\eta" /> curve has a finite range and real noise. In my rough count, it gives us about three independent features: the initial slope <span className="whitespace-nowrap">(<Math math="R_{ct}" />)</span>, the overpotential where the curvature becomes visible, and the limiting current. However, most of the models have three or more free parameters once we add <Math math="\alpha" />, <Math math="\lambda" />, <Math math="R_s" />, or <Math math="L" />. Then more than one mechanism can reproduce the same three features. A better fitting cannot solve this, because the information is not in the curve.
      </p>
      <p>
        I don’t think this is unique to kinetics. I see a similar problem when a DRT analysis is used to separate the charge-transfer resistance from diffusion in an impedance spectrum. It is also an underdetermined problem (this may need its own essay). For now, I just want to say one thing. “The fit is good, therefore the mechanism is right” does not work when several mechanisms can give equally good fits.
      </p>

      <h2>What could separate them</h2>
      <p>
        If one curve cannot decide, we need a different experiment. It should make the candidates predict different things, other than the shape of the curve.
      </p>
      <p>
        For diffusion, we can use geometry. A plateau from <Math math="\lambda" /> does not depend on the electrode thickness, but a diffusion-limited plateau changes with the transport length. So we can change the length on purpose and see whether the plateau moves. This works only if the other things stay the same, and if we know the diffusivity independently. I think these conditions are not easy in a real electrode.
      </p>
      <p>
        For resistance, we need to read the interfacial <Math math="\eta" /> directly, close enough to the reaction plane. Then <Math math="R_s" /> is a measured value and we don’t have to fit it.
      </p>
      <p>
        There is one more problem below these two, and it is the one from my earlier essays. In an intercalation electrode, the equilibrium potential <Math math="U_{eq}(x)" /> moves as the reaction proceeds. In a catalyst, ideally, it does not. If the reference point moves during the measurement, changing the length or removing the resistance is not enough. I think this one has to be solved first.
      </p>
      <Point>
        <p>
          We should ask which experiment can make these models disagree, before we ask which model fits best.
        </p>
      </Point>
      <p>
        What does such an experiment look like for a Li-intercalation electrode, and what assumptions does it still carry? This is where I want to go next.
      </p>
    </Essay>
  );
}
