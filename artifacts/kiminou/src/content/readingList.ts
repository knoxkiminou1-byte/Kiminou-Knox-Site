export type ReadingGroup = { heading: string; subheading: string; books: { title: string; author: string; year?: number; why: string; link?: string }[] };

export const READING_LISTS: ReadingGroup[] = [
  {
    heading: "If You Loved The Spirit of Solomon",
    subheading: "Wisdom, faith, and what being great costs",
    books: [
      {
        title: "Ecclesiastes",
        author: "The Bible",
        why: "The original source. Everything I wrote in Spirit of Solomon starts here. Vanity of vanities, and wisdom still lasts.",
        link: "https://www.biblegateway.com/passage/?search=Ecclesiastes+1&version=NIV",
      },
      {
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        year: 1937,
        why: "Old as time, but the chapter on sexual transmutation changed how I think about discipline and creative energy. Solomon would understand.",
        link: "https://www.amazon.com/Think-Grow-Rich-Napoleon-Hill/dp/1585424331",
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        year: 1988,
        why: "The Personal Legend concept is the same thing Solomon chased. What's yours? This book will force you to answer.",
        link: "https://www.amazon.com/Alchemist-Paulo-Coelho/dp/0062315005",
      },
    ],
  },
  {
    heading: "For Student-Athletes",
    subheading: "Discipline, pressure, and showing up",
    books: [
      {
        title: "Relentless",
        author: "Tim S. Grover",
        year: 2013,
        why: "Tim Grover trained Kobe and MJ. This book is not comfortable. It will demand more from you than you think you have. Read it anyway.",
        link: "https://www.amazon.com/Relentless-Unstoppable-Tim-S-Grover/dp/1476714207",
      },
      {
        title: "The Mamba Mentality",
        author: "Kobe Bryant",
        year: 2018,
        why: "Kobe breaks down every detail of his craft. This is what obsession with your work actually looks like, documented.",
        link: "https://www.amazon.com/Mamba-Mentality-How-Play/dp/0374201234",
      },
      {
        title: "Can't Hurt Me",
        author: "David Goggins",
        year: 2018,
        why: "The accountability mirror concept alone is worth the read. No one gets to make excuses after finishing this.",
        link: "https://www.amazon.com/Cant-Hurt-Me-Master-Your/dp/1544512287",
      },
    ],
  },
  {
    heading: "Black Voices, Black Stories",
    subheading: "What I think every young Black man should read",
    books: [
      {
        title: "Between the World and Me",
        author: "Ta-Nehisi Coates",
        year: 2015,
        why: "Written as a letter to his son. One of the most honest meditations on what it means to live in a Black body in America. Changed my writing.",
        link: "https://www.amazon.com/Between-World-Me-Ta-Nehisi-Coates/dp/0812993543",
      },
      {
        title: "The Autobiography of Malcolm X",
        author: "Malcolm X & Alex Haley",
        year: 1965,
        why: "Required. There is no Black boy who should not read this. His transformation is the most radical arc in American literature.",
        link: "https://www.amazon.com/Autobiography-Malcolm-Told-Alex-Haley/dp/0345376714",
      },
      {
        title: "The Color Purple",
        author: "Alice Walker",
        year: 1982,
        why: "Read it to understand Black women. Understand Black women to understand yourself. This is the empathy book.",
        link: "https://www.amazon.com/Color-Purple-Alice-Walker/dp/0156031825",
      },
      {
        title: "Their Eyes Were Watching God",
        author: "Zora Neale Hurston",
        year: 1937,
        why: "The most beautiful prose in American literature. Hurston's love for Black people radiates off every page.",
        link: "https://www.amazon.com/Their-Eyes-Were-Watching-God/dp/0061120065",
      },
    ],
  },
  {
    heading: "Writing and making things",
    subheading: "For getting better on the page",
    books: [
      {
        title: "On Writing",
        author: "Stephen King",
        year: 2000,
        why: "Half memoir, half craft manual. King is honest in a way most writing books aren't. The advice about reading constantly will change your output.",
        link: "https://www.amazon.com/Writing-Memoir-Craft-Stephen-King/dp/1982159375",
      },
      {
        title: "Bird by Bird",
        author: "Anne Lamott",
        year: 1994,
        why: "\"Shitty first drafts\" is the most liberating idea in writing. Permission to be bad first so you can be great later.",
        link: "https://www.amazon.com/Bird-Some-Instructions-Writing-Life/dp/0385480016",
      },
      {
        title: "Steal Like an Artist",
        author: "Austin Kleon",
        year: 2012,
        why: "Short, but it reframes everything. Every creative person is a remix of what they consumed. Know your influences.",
        link: "https://www.amazon.com/Steal-Like-Artist-Things-Creative/dp/0761169253",
      },
    ],
  },
];
