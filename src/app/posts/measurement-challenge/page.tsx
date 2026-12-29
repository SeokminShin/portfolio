import Essay, { Aside, Point } from '@/components/Essay';
import Math from '@/components/Math';
import { postMetadata } from '@/lib/site';

const SLUG = 'measurement-challenge';

export const metadata = postMetadata(SLUG);

const PAPER = 'https://doi.org/10.1021/acsenergylett.6c01178';

const references = [
  <>Choi, Y., Kweon, H., Shin, S. &amp; Kang, S. D. “Charge-Transfer Kinetics of Intercalation Reactions: A Measurement Challenge.” <em>ACS Energy Lett.</em> (2026). <a href={PAPER} target="_blank" rel="noopener noreferrer">doi.org/10.1021/acsenergylett.6c01178</a></>,
];

export default function MeasurementChallengePost() {
  return (
    <Essay slug={SLUG} references={references}>
      <Aside>
        <p>
          In my previous essay, I ended with a question. If an intercalation material remembers every charge-transfer event, how can we measure the charge-transfer event itself?
        </p>
      </Aside>

      <p>
        This question is the main topic of our Viewpoint in <em>ACS Energy Letters</em>, <a href={PAPER} target="_blank" rel="noopener noreferrer">“Charge-Transfer Kinetics of Intercalation Reactions: A Measurement Challenge”</a> (Choi et al., 2026). Here I want to explain it in my own words.
      </p>
      <p>
        More than 45 years after the first report on layered oxides, we still do not have a consensus on how to model Li intercalation. Some say that a Butler–Volmer (BV) model is sufficient. Others had to add a film resistor. A more recent study says that coupled ion–electron transfer (CIET) theory is necessary. So who is right?
      </p>
      <p>
        We looked at it from a different side. These studies used different measurement and analysis methods. It is difficult to measure the relation between the reaction rate and the overpotential precisely, and we think this difficulty leads to the different conclusions.
      </p>

      <h2>The reference point moves</h2>
      <p>
        In catalysis, the active material does not change (ideally). So we can build a steady state, where the redox potential stays constant. Then we can read the current at a given overpotential.
      </p>
      <p>
        A battery material stores the product, so its redox potential shifts as the reaction goes on. We have to extract the overpotential during this transient change. To correct for the shift, we need the composition at the surface of the particle, and the bulk average is not enough. We usually cannot measure this directly, so the correction depends on a model.
      </p>
      <Point>
        <p>
          In catalysis, we can hold the redox potential and measure the rate. In a battery material, the redox potential moves while we are measuring.
        </p>
      </Point>
      <p>
        This becomes a serious problem at large overpotential. All the models become linear at small overpotential, so we need the large overpotential data to distinguish them. However, this is also the region where the shift gives the largest uncertainty.
      </p>

      <h2>How we tested the methods</h2>
      <p>
        We took three methods from the literature and ran a recovery test on each. The idea is simple. We put a known <Math math="i\text{-}\eta" /> relation (a BV equation) into a simulation as the “truth.” Then we applied the reported method to the simulated data and checked whether it gives the same relation back. We made the conditions easier than in a real experiment. So if a method fails here, I think it would be difficult for it to work in a real cell.
      </p>

      <h3>Method 1: extrapolation to <Math math="t = 0" /></h3>
      <p>
        This method applies a current step to a single-particle-thick electrode and records the voltage. After the first 1–2 seconds, the voltage changes slowly, mainly because of the redox-potential shift. So a line is fitted to this part and extrapolated back to <Math math="t = 0" /> to obtain the instantaneous overvoltage.
      </p>
      <p>
        It works well at small overpotential (<Math math="\eta < k_BT/e" />). However, at large overpotential (<Math math="\eta > 3k_BT/e" />), it deviates from the truth. The surface redox potential shifts faster near <Math math="t = 0" /> than the line assumes, so the overpotential is overestimated. This error grows with the current. After that, it is difficult to say whether the measured curve follows BV with a film resistor or something else.
      </p>
      <p>
        A small error matters here because the current depends on the overpotential exponentially. In the paper, we give an example at <Math math="e\eta/k_BT = 6" />. A 10% error in the overpotential becomes a factor of 1.8 in the current.
      </p>

      <h3>Method 2: reading the current at <Math math="\tau" /></h3>
      <p>
        This method applies a voltage step and reads the current at a certain time <Math math="\tau" />. This time comes from the resonant frequency of the charge-transfer semicircle in EIS. The purpose is to wait until the double-layer charging is over, but to read the current before the redox potential shifts too much.
      </p>
      <p>
        When we simulated it, the recovered <Math math="i\text{-}\eta" /> curve was almost a straight line, although the truth we put in was nonlinear. A big part of this error was the voltage drop from the high-frequency resistance, which was not corrected. When we removed this resistance from the model, the result became better, but the nonlinear shape was still not fully recovered. There are two reasons for this.
      </p>
      <ol>
        <li><strong>The Warburg element takes a part of the bias.</strong> It is a diffusive chemical capacitor. With a 100 mV step, it already takes 10.7 mV at <Math math="\tau" />, and the reaction overvoltage is overestimated by about 15%. This error tends to increase with the bias, so the curve becomes flatter.</li>
        <li><strong><Math math="\tau" /> is not the charging time.</strong> The resonance time is <Math math="R_{CT}C_{DL}" />, but the double layer is charged on the time scale of <Math math="R_0C_{DL}" />. So reading the current at <Math math="\tau" /> is somewhat arbitrary.</li>
      </ol>

      <h3>Method 3: nonlinear impedance</h3>
      <p>
        The last method uses impedance with a large bias, either a large sinusoidal current (LA-GEIS) or a large continuous current under the EIS signal (O-GEIS). It tries to avoid the shift by using only the response at the fundamental frequency, and it obtains the transfer coefficient <Math math="\alpha" /> from there.
      </p>
      <p>
        In this test, we even assumed that the redox potential does not shift at all. Still, the methods did not give the right <Math math="\alpha" />. When we put in <Math math="\alpha = 0.5" />, LA-GEIS returned about 0.57 and O-GEIS returned about 0.71. In theory, this could be fixed by amending the analysis equations. However, we do not know whether the fundamental frequency alone is sensitive enough to detect a deviation from BV.
      </p>

      <h2>What should we do then?</h2>
      <p>
        I don’t think these results say that the previous studies are useless, or that BV or CIET is wrong. They say that we need more research on whether the known methods can determine the charge-transfer kinetics of Li intercalation.
      </p>
      <p>
        There is an irony here. Chemical capacitance is the reason why a battery material is useful. It also means that the redox potential shifts with the reaction, and this is what makes the kinetic measurement difficult.
      </p>
      <p>
        We may try to correct for the shift with a better equation. However, any correction assumes a model of how the composition changes inside the material. If that model is slightly wrong, the error is amplified in the nonlinear region. Then we cannot verify whether the kinetics we obtained came from the material or from the correction.
      </p>
      <p>
        So I think we need a measurement where the redox potential does not move in the first place. In the Viewpoint, we suggested that specially designed electrode patterns could produce such a steady state, from the balance of simultaneous delithiation and lithiation. This would be the next challenge.
      </p>
      <p>
        Before going there, I want to step back once. I have used the words “voltage” and “potential” many times in this essay. What do we actually measure with a voltmeter?
      </p>
    </Essay>
  );
}
