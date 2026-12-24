// Stand-in for GET /team. Names and roles come from indigolandmark.com/about.
import { image } from '../site-pictures/image.js'

export const team = [
  { id: 1, name: 'Risat Hasan', role: 'Chairman', photo: image('team/risat-hasan', 'Risat Hasan') },
  {
    id: 2,
    name: 'Mir Shahinur Rahaman',
    role: 'Managing Director',
    photo: image('team/mir-shahinur-rahaman', 'Mir Shahinur Rahaman'),
  },
  {
    id: 3,
    name: 'Shazzad Hossain Shuvo',
    role: 'Director',
    photo: image('team/shazzad-hossain-shuvo', 'Shazzad Hossain Shuvo'),
  },
  {
    id: 4,
    name: 'Mojibur Rahaman Sarkar',
    role: 'Director',
    photo: image('team/mojibur-rahaman-sarkar', 'Mojibur Rahaman Sarkar'),
  },
]
