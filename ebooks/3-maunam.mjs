import { V, S, others } from "./refs.mjs";
const D = (d, deva, roman, title, body, today, ground = "") => ["day", { d, deva, roman, title, body, today, ground }];
export default {
  slug: "maunam-less-noise", deva: "मौनम्", roman: "Maunam", en: "Less Noise",
  line: "Twenty-one days towards quiet.", ground: "sand", cover: "mudra", pos: "50% 60%", devaSize: 62,
  toc: [["बाह्य", "The noise around us"], ["वाक्", "The noise we make"], ["मनस्", "The noise within"], ["लेखक", "About the author"]],
  pages: [
    ["cover"],
    ["epigraph", { deva: "मनःप्रसादः सौम्यत्वं<br>मौनमात्मविनिग्रहः", en: "A serene mind, gentleness, silence, self-restraint: this is the discipline of the mind.", ref: "Bhagavad Gita 17.16", ground: "" }],
    ["letter", { title: "Before the first day", body: `
You are probably good at many things. You answer quickly, you carry a great deal, and people rely on you. And somewhere behind all of it there may be a hum that never quite switches off.

This book is for that hum.

It asks for about ten minutes a day, for twenty-one days. One page, one small act, one line in your own hand. The first week looks at the noise around us. The second, at the noise we make. The third, at the noise within.

There is nothing magical about twenty-one. It is simply long enough to notice a difference, and short enough to begin.

I am walking it with you, as a student.` }],
    ["toc"],
    ["list", { eb: "How to use this book", title: "Four small rules", ground: "", items: [["एक", "One page a day. Read it in the morning."], ["द्वि", "Do the act, even badly."], ["त्रि", "Write one line at night. One is enough."], ["चतुर्", "Miss a day? Go on from where you stopped."]], note: "You can write on a printed copy, on your tablet, or in any old notebook." }],

    ["opener", { photo: "stand", deva: "बाह्य", roman: "Bahya", kicker: "Week one", title: "The noise around us", line: "Begin with what can be switched off." }],
    D(1, "श्रवण", "Shravana", "Hear what is here", `Before we take anything away, let us find out what is there. We stop noticing noise long before it stops affecting us, the way we stop smelling our own house.

Today you change nothing. You are only a visitor in your own life, with very good ears.`, "Sit for five minutes and write down every sound you can hear."),
    D(2, "द्वार", "Dvara", "Close one door", `A bedroom used to have one door. Now it has a second, small and glowing, through which anyone in the world may enter at any hour.

You would not let a crowd stand at the end of your bed. Close that door for one night and see who you are without them.`, "Tonight, the phone sleeps in another room.", "sand"),
    D(3, "प्रभात", "Prabhata", "The first half hour", `Whoever speaks to you first sets the key for the day. If it is a headline, the day begins in a stranger's worry.

Let it be something slower. Water. Light at the window. Your own breath, before anyone else's opinion.`, "No screen for the first thirty minutes after waking."),
    D(4, "अवकाश", "Avakasha", "Make a little space", `Objects make noise too. Each thing on a crowded table quietly says <i>fix me, read me, put me away</i>.

You need not become a person with an empty house. One clear surface is enough. The eye needs somewhere to rest, as music needs its silences.`, "Clear one surface completely. Leave it bare for the week.", "maroon"),
    ["photo", { photo: "windows", text: "The eye needs somewhere to rest,<br>as music needs its silences." }],
    D(5, "आहार", "Ahara", "Eat one quiet meal", `We have begun to eat the way we charge a battery, while doing something else.

A meal without a screen can feel strangely long at first. That is only its real length. Stay for it. Notice when the food is hot, when it is salty, when you have had enough.`, "One meal today with no screen and no hurry."),
    D(6, "सन्ध्या", "Sandhya", "Let the evening arrive", `<i>Sandhya</i> is the joining, the soft hour where day meets night. Electric light has nearly erased it. We go from noon to sleep with nothing in between.

Give the evening back its edge. Let the room grow dim, and let yourself dim a little with it.`, "An hour before bed, turn off the bright lights. Keep one lamp.", "sand"),
    D(7, "विश्राम", "Vishrama", "Half a day without a feed", `Today is longer, because the first week is done. For half a day, take in nothing that was made to hold your attention.

You may feel bored, then restless, then, if you stay, something close to spacious. Boredom is often just the doorway. Most of us turn back at the door.`, "From morning until midday: no feeds, no news, no video."),
    ["write", { title: "The first week", prompts: ["The noise I had stopped noticing", "What was easier than I expected", "One thing I will keep switched off"], lines: 2, ground: "maroon" }],

    ["opener", { photo: "crossed", deva: "वाक्", roman: "Vak", kicker: "Week two", title: "The noise we make", line: "Speech is also a sound we put into the world.", pos: "50% 40%" }],
    ["epigraph", { deva: "अनुद्वेगकरं वाक्यं<br>सत्यं प्रियहितं च यत्", en: "Words that do not disturb, that are true, kind and of use.", ref: "Bhagavad Gita 17.15", ground: "deep" }],
    D(8, "मौन", "Mauna", "One silent hour", `To keep silence on purpose is an old practice, and a surprisingly friendly one. You discover how much of your talking was only a way of filling the room.

Tell the people at home, so that nobody is hurt. Smile a good deal. Notice what you almost said.`, "Choose one hour, while awake and among people, and do not speak."),
    D(9, "विराम", "Virama", "The pause", `In music, the rest is written as carefully as the note. A phrase without a breath in it is only a list.

Most of our regrets are quick ones. They live in the half second between hearing and answering. Today, make that half second a little wider.`, "Take one full breath before every reply, spoken or typed.", "sand"),
    D(10, "सत्य", "Satya", "Say the true thing", `Small untruths are noisy. <i>I'm fine. No problem at all. I was just about to call you.</i> Each must be remembered and looked after.

The truth needs no maintenance. It can be said gently, and it can be short. Often it is the shortest thing in the room.`, "Replace one automatic answer with an honest one."),
    D(11, "प्रिय", "Priya", "Say the kind thing", `We think warm things about people and then do not mention it, as if they could hear us thinking.

There is a kind of silence that is only stinginess. This is the day to break it. Less noise does not mean fewer good words. It means there is finally room for them.`, "Tell one person, plainly, something you value in them.", "maroon"),
    ["photo", { photo: "garden2", text: "Less noise does not mean<br>fewer good words." }],
    D(12, "सन्तोष", "Santosha", "A day without complaint", `<i>Santosha</i> is contentment. It is not pretending that all is well. If something needs changing, say so to the person who can change it.

But the other kind, the muttering at traffic and weather and slow lifts, changes nothing. It is only a drum we carry about, and play to ourselves.`, "Catch each complaint before it is spoken. Count them, with humour."),
    D(13, "नकार", "Nakara", "A graceful no", `Every yes you did not mean becomes a noise later: a crowded calendar, a tight jaw, a favour done with resentment.

A clear no is quiet. It has no long excuse attached to it. <i>Thank you for asking. I can't, this time.</i> Then let the silence after it stand.`, "Decline one thing, kindly, in two sentences or fewer.", "sand"),
    D(14, "सङ्ग", "Sanga", "One unhurried talk", `Two weeks of quieting were partly for this. When there is less noise in us, someone else can finally be heard.

Choose a person. Leave the phone somewhere else. Ask how they are, and then do the rare thing, which is to wait for the second answer.`, "Give someone thirty minutes, with nothing else in your hands."),
    ["write", { title: "The second week", prompts: ["What I almost said, and was glad I didn't", "What I finally said", "The person I heard properly"], lines: 2, ground: "deep" }],

    ["opener", { photo: "profile", deva: "मनस्", roman: "Manas", kicker: "Week three", title: "The noise within", line: "The quietest room is the last one we enter." }],
    ["epigraph", { deva: "अभ्यासेन तु कौन्तेय<br>वैराग्येण च गृह्यते", en: "By practice, and by letting go, the restless mind is held.", ref: "Bhagavad Gita 6.35", ground: "sand" }],
    D(15, "श्वास", "Shvasa", "Follow one breath", `The mind is always somewhere else. The breath is never anywhere but here. That makes it a very good friend, and a very good place to stand.

You are not trying to breathe well. You are only trying to be there while it happens, for one breath, and then for another.`, "Five minutes. Count ten breaths, then begin again at one."),
    D(16, "एक", "Eka", "One thing", `We call it doing two things at once. Mostly it is doing two things alternately, and both rather badly.

There is a deep pleasure in giving one thing the whole of yourself, even a small thing. A cup being washed. An email with a beginning and an end. One thing has an edge. You can finish it.`, "For one hour, do a single task. One window, one table, one thing.", "maroon"),
    D(17, "लेखन", "Lekhana", "Empty the pockets", `Some thoughts circle only because they are afraid of being forgotten. Write them down, and they can land.

Do not try to write well. This page will not be read, not even by you. It is more like turning out your pockets at the end of a long journey.`, "Write without stopping for ten minutes. Then put the page away.", "sand"),
    ["photo", { photo: "rail", text: "Some thoughts circle only because<br>they are afraid of being forgotten." }],
    D(18, "ध्यान", "Dhyana", "Sit, and let it be loud", `Many people stop meditating because it is noisy in there. But the noise was not caused by the sitting. Sitting only turned off the other radio.

Let it be loud. You are not the noise. You are the one who hears it, and that one has been quiet all along.`, "Ten minutes of sitting. Whatever comes, let it come and go."),
    D(19, "त्याग", "Tyaga", "Put one thing down", `Look for something you are still carrying that ended long ago. An argument you keep winning in the shower. A version of yourself that was due years back.

You need not solve it, or forgive anyone by this evening. Only notice the weight, and set it on the ground for one day.`, "Name it on paper. Fold the paper. Let it rest somewhere outside your room.", "maroon"),
    D(20, "एकान्त", "Ekanta", "Go out alone", `Hills have been my best teachers of quiet. They were here long before any of this, and they are in no hurry to discuss it.

You may not have a hill. A park will do, or a long road early in the day. Go without a companion, a podcast or a purpose. Loneliness and solitude can look alike from the outside. Go and see which one it is.`, "Walk alone for thirty minutes. Bring nothing back but yourself."),
    D(21, "शान्ति", "Shanti", "The quiet that stays", `<i>Shanti</i> is usually said three times: for the world around us, for those near us, and for what is within. It is close to the three weeks you have just walked.

Quiet was never something you had to build. You only took a few things away, and there it was, a little shy, waiting.`, "Sit for ten minutes. Then read your twenty lines, slowly.", "sand"),
    ["write", { title: "What I will keep", prompts: ["Three quiet things I will carry on", "The noise I will not let back in", "A letter to myself, a year from now"], lines: 3, ground: "" }],
    ["text", { head: "On the twenty-second day", body: `
The noise will return. It has excellent manners and will not take offence that you were away.

But you have been to the quiet now, and you know the road. That is the real gift of these days. Not a silent life, which I doubt any of us wants, but a way back.

Keep two or three of the small acts, the ones that felt like yours. New habits can take months to settle, and missing a day does little harm. Let the rest go. Come back to the book when the hum gets loud.

And if it helped, pass it on to someone who is tired. It is free, and it was meant to travel.`, drop: "Less noise. More life." }],
    ["photo", { photo: "sit" }],
    ["author"],
    ["sources", { items: [V("Bhagavad Gita 6.35, 17.15 and 17.16."), S.habit] }],
    ["back", { others: others("मौनम्") }],
  ],
};
