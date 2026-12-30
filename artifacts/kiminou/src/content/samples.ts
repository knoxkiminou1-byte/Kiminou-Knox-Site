/** Poems and lines Kiminou already shares online, keyed by book. */
export const SAMPLE_POEMS: Record<string, { title: string; text: string }[]> = {
  "spirit-solomon": [
    {
      title: "Rise",
      text: `They called me wise before I learned
what wisdom cost—
before the gold turned cold
in hands that held too much.

I built kingdoms on foundations
of borrowed time,
thought I could master
what was meant to humble me.

But every crown weighs heavy
on a head that knows
the price of being loved
for what you own.`,
    },
    {
      title: "The Weight of Choosing",
      text: `Between right and easy,
I chose comfort.
Between truth and peace,
I chose silence.

Now I sit in the ruins
of my careful compromises,
wondering if wisdom
was always meant to hurt this much.

Solomon had his temple;
I have my lessons,
both built from stones
of what we thought we knew.`,
    },
    {
      title: "What Remains",
      text: `When the last applause fades,
when the crowds disperse,
when the mirrors show
only the man beneath the myth—
what remains?

Not the gold or glory,
not the songs they sang,
but the quiet truth
that love was always
the only currency that mattered.

And I spent it all
on things that couldn't love me back.`,
    },
  ],
};

/** Reading samples (PDF), as offered on the book pages. */
export const SAMPLE_PDFS: Record<string, string> = {
  "spirit-solomon": "/books/spirit-of-solomon-sample.pdf",
  "our-father": "/books/our-father-sample.pdf",
  "poems-black-boy": "/books/poems-from-a-black-boy-sample.pdf",
  "hopeless-romantic": "/books/hopeless-romantic-sample.pdf",
};
