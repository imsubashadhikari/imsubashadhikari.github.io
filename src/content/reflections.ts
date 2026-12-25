/**
 * "Everything vibrates": Subash's philosophy, felt rather than explained.
 * A few words on the page; the evidence sits folded underneath ("The science").
 * What science supports is cited; what is his belief is labelled as belief
 * (the law of attraction is not proven science, resonance is).
 */

export type Source = { claim: string; label: string; href: string };

export const vibration = {
  eyebrow: "III · स्पन्दन",
  title: "Everything vibrates.",
  band: { low: "20 Hz", high: "20,000 Hz", line: "All we can hear. Everything else vibrates anyway." },
  inputsTitle: "What we take in tunes us.",
  inputs: ["Sound", "Food", "Company", "Habit", "Intention"],
  belief: "Tune yourself, and what matches resonates back.",
  scienceLabel: "The science",
  science: [
    { claim: "Humans hear about 20 Hz to 20,000 Hz.", label: "Purves et al., Neuroscience, 2nd ed. (2001)", href: "https://www.ncbi.nlm.nih.gov/books/NBK10924/" },
    { claim: "Atoms are always in motion; heat is that motion.", label: "Feynman Lectures on Physics, Vol. I, ch. 1", href: "https://www.feynmanlectures.caltech.edu/I_01.html" },
    { claim: "Matter behaves as a wave.", label: "Davisson & Germer, Physical Review 30, 705 (1927)", href: "https://doi.org/10.1103/PhysRev.30.705" },
    { claim: "A string tuned alike answers another: resonance.", label: "Feynman Lectures on Physics, Vol. I, ch. 23", href: "https://www.feynmanlectures.caltech.edu/I_23.html" },
    { claim: "Brain activity locks onto a musical beat.", label: "Nozaradan et al., J. Neuroscience 31, 10234 (2011)", href: "https://doi.org/10.1523/JNEUROSCI.0411-11.2011" },
    { claim: "People who move in sync cooperate more.", label: "Wiltermuth & Heath, Psychological Science 20, 1 (2009)", href: "https://doi.org/10.1111/j.1467-9280.2008.02253.x" },
    { claim: "Sound: music lowers stress, in body and mind.", label: "de Witte et al., Health Psychology Review 14, 294 (2020)", href: "https://doi.org/10.1080/17437199.2019.1627897" },
    { claim: "Food: improving diet lifted depression in a clinical trial.", label: "Jacka et al., BMC Medicine 15, 23 (2017)", href: "https://doi.org/10.1186/s12916-017-0791-y" },
    { claim: "Company: happiness spreads through social networks.", label: "Fowler & Christakis, BMJ 337, a2338 (2008)", href: "https://doi.org/10.1136/bmj.a2338" },
    { claim: "Habit: daily repetition makes behaviour automatic (median 66 days).", label: "Lally et al., Eur. J. Social Psychology 40, 998 (2010)", href: "https://doi.org/10.1002/ejsp.674" },
  ] satisfies Source[],
  honesty: "Intention is belief, not science. So is the “law of attraction”. Resonance is real; I hold the rest as a musician, not a physicist.",
};
