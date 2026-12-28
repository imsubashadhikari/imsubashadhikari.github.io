/** Sources cited in the ebooks. The studies are the ones already checked for the website. */
export const S = {
  hear: "Hearing range: Purves et al., <i>Neuroscience</i>, 2nd ed. (2001).",
  reson: "Resonance: <i>The Feynman Lectures on Physics</i>, Vol. I, ch. 23.",
  beat: "Brain and beat: Nozaradan et al., <i>Journal of Neuroscience</i> 31, 10234 (2011).",
  sync: "Moving in step: Wiltermuth &amp; Heath, <i>Psychological Science</i> 20, 1 (2009).",
  music: "Music and stress: de Witte et al., <i>Health Psychology Review</i> 14, 294 (2020).",
  food: "Diet and mood: Jacka et al., <i>BMC Medicine</i> 15, 23 (2017). A small trial, in people with depression.",
  company: "Happiness in networks: Fowler &amp; Christakis, <i>BMJ</i> 337, a2338 (2008). An observational study.",
  habit: "Habit formation: Lally et al., <i>European Journal of Social Psychology</i> 40, 998 (2010).",
};
export const V = (t) => `Verse: ${t} Rendered into English freely, for sense.`;
export const all = [["प्रभातम्", "The Quiet Morning"], ["स्वरसाधना", "Tune Yourself"], ["मौनम्", "Less Noise"], ["श्रवणम्", "The Art of Listening"]];
export const others = (d) => all.filter(([x]) => x !== d);
