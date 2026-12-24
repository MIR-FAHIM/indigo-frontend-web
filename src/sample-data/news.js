// Stand-in for GET /news and GET /news/{slug}. The old site had no real news, so these three
// are ideas for your first stories. Delete them when real news arrives.
import { image } from '../site-pictures/image.js'

export const news = [
  {
    id: 1,
    slug: 'sample-new-floor',
    project_slug: 'indigo-delera',
    title: 'Sample story: a new floor is ready',
    published_on: null,
    excerpt: 'Tell families which floor was cast, and what happens next.',
    body: [
      'Start with the news itself: which floor was cast, and on which day.',
      'Then say what it means for the families who booked a flat. When does the next floor start? When does the brickwork follow?',
      'Finish with one photo from the site. People share a photo long before they share a paragraph.',
    ],
    image: image('delera/07', 'Looking up at the glass and hanging plants of Indigo Delera'),
    is_sample: true,
  },
  {
    id: 2,
    slug: 'sample-visit-day',
    project_slug: 'indigo-hanora',
    title: 'Sample story: a visit day at the building',
    published_on: null,
    excerpt: 'Invite people to see a flat, with the day, the time and who will meet them.',
    body: [
      'Say the day, the time and the place in the first sentence, so nobody has to search for it.',
      'Name the person who will meet visitors at the gate, and give one phone number.',
      'After the day, add two or three photos and the questions people asked most.',
    ],
    image: image('hanora/07', 'Gate and planters at the entrance of Indigo Hanora'),
    is_sample: true,
  },
  {
    id: 3,
    slug: 'sample-first-keys',
    project_slug: 'indigo-sofiyaa',
    title: 'Sample story: the first family gets its keys',
    published_on: null,
    excerpt: 'Show the day a family moved in, with their own words.',
    body: [
      'Ask the family first, and use only the words and photos they are happy to share.',
      'Tell what they were waiting for: the school nearby, the roof garden, or a room for a parent.',
      'Close with the building itself, and link to its page for anyone who wants the same.',
    ],
    image: image('sofiyaa/08', 'Indigo Sofiyaa at sunset'),
    is_sample: true,
  },
]
