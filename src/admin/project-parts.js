import { Address } from './parts/address.jsx'
import { Details } from './parts/details.jsx'
import { Facts } from './parts/facts.jsx'
import { Floors } from './parts/floors.jsx'
import { Pictures } from './parts/pictures.jsx'
import { Progress } from './parts/progress.jsx'
import { Story } from './parts/story.jsx'

const many = (count, one, more = `${one}s`) => (count === 0 ? 'Nothing yet' : `${count} ${count === 1 ? one : more}`)

const parts = {
  facts: { title: 'Name and facts', Form: Facts, sum: ({ summary }) => summary || 'No description yet' },
  address: {
    title: 'Address and map',
    Form: Address,
    sum: ({ address }) => (address ? `Sector ${address.sector}, Road ${address.road}, Plot ${address.plot}` : 'Nothing yet'),
  },
  pictures: {
    title: 'Pictures',
    Form: Pictures,
    isForStaff: true,
    sum: ({ cover_image_id: cover, gallery_ids: gallery }) => many(gallery.length + (cover ? 1 : 0), 'picture'),
  },
  floors: {
    title: 'Floors and flats',
    Form: Floors,
    sum: ({ floors, flat_size_sqft: size }) => (size ? `${floors} floors, ${size.toLocaleString('en')} sq ft each` : 'Nothing yet'),
  },
  progress: {
    title: 'Building progress',
    Form: Progress,
    sum: ({ floors, construction_progress: progress }) =>
      progress ? `${progress.floors_built} of ${floors} floors are up` : 'Nothing yet',
  },
  details: {
    title: 'Design details',
    Form: Details,
    sum: ({ architecture_features: details }) => many(details.length, 'detail'),
  },
  milestones: { title: 'Milestones', list: 'milestones', sum: (project) => many(project.milestones.length, 'milestone') },
  solved: {
    title: 'What you solved',
    list: 'problems_solved',
    sum: (project) => many(project.problems_solved.length, 'problem'),
  },
  achieved: {
    title: 'What you achieved',
    list: 'achievements',
    sum: (project) => many(project.achievements.length, 'achievement'),
  },
  reviews: { title: 'What families say', list: 'reviews', sum: (project) => many(project.reviews.length, 'review') },
  ideas: { title: 'Ideas so far', list: 'concept', sum: (project) => many(project.concept.length, 'idea') },
}

// The parts of each kind of page, in the order that is easiest to fill in.
const pages = {
  ongoing: ['facts', 'address', 'pictures', 'floors', 'progress', 'details'],
  handed_over: ['facts', 'address', 'pictures', 'reviews', 'solved', 'achieved', 'milestones', 'details'],
  planned: ['facts', 'address', 'pictures', 'ideas'],
}

// `Form` edits a part. The story lists share one form, which needs to know its `list`.
export const partsOf = ({ status }, isOwner) =>
  pages[status]
    .map((key) => ({ key, Form: Story, ...parts[key] }))
    .filter(({ isForStaff }) => isOwner || isForStaff)
