export interface MediaTile {
  src?: string
  alt: string
  caption?: string
  title: string
  vibe?: string
}

export const personalPageData = {
  hero: {
    eyebrow: 'OFF THE CLOCK',
    titlePrefix: 'A little about',
    titleEmphasis: 'who I am.',
    subtitle: 'Gaming, movies, hanging out with friends, and whatever else keeps me sane.',
    portraitSrc: 'personal-casual.png',
    portraitAlt: 'Nishant sitting casually',
  },
  sections: {
    gaming: {
      heading: 'Gaming',
      body: 'Mostly playing to switch off—currently rotating Wuthering Waves and whatever co-op or story game catches my eye.',
      tiles: [
        {
          title: 'Wuthering Waves',
          src: 'personal-media/gaming-live.jpg',
          alt: 'Player at a gaming station during an esports match',
          caption: 'In rotation',
        },
        {
          title: 'Co-op or story games',
          src: 'personal-media/gaming-setup.jpg',
          alt: 'Wireless game controller lit by cyan and violet light',
          caption: 'Just to unwind',
        },
      ],
    },
    movies: {
      heading: 'Movies & Shows',
      body: 'I pick whatever fits the mood—sometimes familiar, sometimes something completely new.',
      tiles: [
        {
          title: "Tonight's pick",
          src: 'personal-media/movie-theater.jpg',
          alt: 'Red seats in a dark movie theater',
          vibe: 'Moody',
        },
        {
          title: 'Comfort rewatch',
          src: 'personal-media/movie-projector.jpg',
          alt: 'Vintage film reels on a projector',
          vibe: 'Cozy',
        },
        {
          title: 'Next up',
          src: 'personal-media/movie-screen.jpg',
          alt: 'Clapperboard on a film set',
          vibe: 'Curious',
        },
      ],
    },
    hangouts: {
      heading: 'Friends & Hangouts',
      body: 'Low-key plans, food runs, and nights that are better when nobody checks the time.',
      tiles: [
        {
          title: 'Good people, bad jokes.',
          src: 'personal-media/friends-outing.jpg',
          alt: 'Friends enjoying a seaside outing together',
          caption: 'The usual crew',
        },
        {
          title: 'One more game',
          src: 'personal-media/friends-game.jpg',
          alt: 'A board game set up for a relaxed game night',
          caption: 'Late again',
        },
        {
          title: 'Food runs',
          src: 'personal-media/friends-food.jpg',
          alt: 'Friends sharing a meal around a restaurant table',
          caption: 'One more stop',
        },
      ],
    },
  },
  footer: {
    signOff: 'Just Nishant, off the clock.',
    cta: 'IF SOMETHING HERE RESONATED, SAY HELLO.',
    showLinkedIn: false,
  },
} satisfies {
  hero: {
    eyebrow: string
    titlePrefix: string
    titleEmphasis: string
    subtitle: string
    portraitSrc: string
    portraitAlt: string
  }
  sections: Record<string, { heading: string; body: string; tiles: MediaTile[] }>
  footer: { signOff: string; cta: string; showLinkedIn: boolean }
}
