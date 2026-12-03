export const CATEGORIES = [
  { id: 'Design', label: 'Design', cardClass: 'category-card-purple', blurb: 'Layout, type, and visual craft' },
  { id: 'Culture', label: 'Culture', cardClass: 'category-card-pink', blurb: 'Books, films, and shared spaces' },
  { id: 'Work', label: 'Work', cardClass: 'category-card-blue', blurb: 'Habits, focus, and making things' },
  { id: 'Travel', label: 'Travel', cardClass: 'category-card-orange', blurb: 'Trains, cities, and quiet corners' },
  { id: 'Everyday', label: 'Everyday', cardClass: 'category-card-green', blurb: 'Small routines worth keeping' },
];

export const SEED_POSTS = [
  {
    id: 'quiet-mornings-in-the-library',
    title: 'Why the quietest table in the library makes the best desk',
    author: 'Aarav Mehta',
    category: 'Work',
    excerpt:
      'There is something about arriving before nine, setting down a single notebook, and letting the room wake up around you.',
    content: `Most mornings I walk past the main reading hall and head straight for the third-floor corner beside the tall windows. The chairs creak a little and the radiator hums in winter, which somehow makes it easier to concentrate than total silence.

When you only bring what fits in one small bag, you stop rearranging your desk and start doing the reading you came for. Two hours pass before you even check the clock.

I used to think good work needed a whole afternoon blocked off on a calendar. Lately I have noticed that forty unhurried minutes with a pen and paper beats three scattered hours with twelve open tabs.`,
    createdAt: '2026-11-18T08:30:00.000Z',
    saved: true,
    featured: true,
  },
  {
    id: 'hand-lettered-signs-around-town',
    title: 'Looking closely at hand-painted shop signs before they disappear',
    author: 'Meera Nair',
    category: 'Design',
    excerpt:
      'A short walk down the older market streets reveals decades of brush lettering, weathered enamel, and fearless colour choices.',
    content: `Before vinyl banners took over every storefront, local sign painters worked directly on wood, tin, and plaster. You can still spot their work above tea stalls and tailors if you remember to look up past the awnings.

What strikes you first is how confident the spacing is. Even when a letter leans slightly to the left, the whole word holds together because the painter balanced it by eye rather than on a grid.

I started photographing one sign a week on my walk home. Together they form an unplanned archive of the neighbourhood—part typography lesson, part local history.`,
    createdAt: '2026-11-14T14:15:00.000Z',
    saved: false,
    featured: false,
  },
  {
    id: 'overnight-train-to-kochi',
    title: 'Notes from an overnight train along the coast',
    author: 'Rohan Kulkarni',
    category: 'Travel',
    excerpt:
      'Paper cups of cardamom tea at dawn, station names called out through the fog, and watching coconut palms replace city concrete.',
    content: `Overnight trains have their own sense of time. You board under fluorescent station lights with a heavy backpack, and by midnight the carriage settles into a steady rhythm of steel on track.

Around five in the morning, someone in the next compartment always unwraps breakfast early, and the smell of roasted spices drifts down the aisle. Outside, the sky turns pale blue over flooded paddy fields and narrow canals.

By the time the train pulls into the coastal junction, you feel like you have travelled much farther than a map suggests.`,
    createdAt: '2026-11-09T11:00:00.000Z',
    saved: false,
    featured: false,
  },
  {
    id: 'keeping-a-commonplace-notebook',
    title: 'How a pocket notebook replaced my endless bookmarks',
    author: 'Nisha Kapoor',
    category: 'Everyday',
    excerpt:
      'Saving links felt productive until I realized I never opened them again. Writing down two lines by hand changed what I actually remember.',
    content: `For years my browser held hundreds of saved articles sorted into neat folders I rarely revisited. Saving a link takes half a second, which means you never have to decide why it mattered.

Last semester I switched to carrying a thin A6 notebook in my jacket pocket. Whenever I read a paragraph worth keeping, I copy a single sentence and add the page number or author underneath.

Flipping back through those pages at the end of the month feels completely different from scrolling a list. You only write down what you truly care to carry.`,
    createdAt: '2026-11-04T17:45:00.000Z',
    saved: true,
    featured: false,
  },
  {
    id: 'sunday-film-club-in-a-hostel-room',
    title: 'What we learned from running a Sunday film club in a tiny room',
    author: 'Kabir Sen',
    category: 'Culture',
    excerpt:
      'A borrowed projector, a white bedsheet taped to the wall, and twenty people arguing happily about endings until midnight.',
    content: `It started because four of us were tired of watching movies alone on laptops with headphones. We taped an old cotton sheet across the wardrobe doors, borrowed speakers from the music room, and invited whoever happened to be in the corridor.

The best part was never the film itself—it was the twenty minutes afterward when nobody wanted to leave yet. People who barely spoke in class had strong opinions about lighting, soundtracks, and whether a character deserved a second chance.

You do not need a big budget or a formal club to build a tradition. A shared hour every Sunday evening is enough.`,
    createdAt: '2026-10-28T19:20:00.000Z',
    saved: false,
    featured: false,
  },
];
