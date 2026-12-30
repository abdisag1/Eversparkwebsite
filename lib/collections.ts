/**
 * What the admin can edit. Each entry drives its list, its form and its validation,
 * so adding a field here is all it takes for it to appear in the admin.
 */
import { needs, rangeNames } from './ranges.ts'

export type Field = {
  name: string
  label: string
  type: 'text' | 'textarea' | 'body' | 'list' | 'pairs' | 'image' | 'gallery' | 'select' | 'number' | 'date' | 'toggle' | 'slug' | 'url' | 'email' | 'checks'
  help?: string
  required?: boolean
  options?: string[]
  max?: number
  /** For pairs: the right side must be a number. */
  numeric?: boolean
}
export type Collection = {
  name: string
  label: string
  singular: string
  description: string
  titleField: string
  /** Second line shown in the admin list. */
  detail?: string
  image?: string
  publicPath?: string
  ordered?: boolean
  fields: Field[]
}

export const serviceIcons = ['Funnel', 'Drop', 'Flask', 'Sun', 'CreditCard', 'Broadcast', 'Wrench', 'Waves', 'Lightning', 'Code', 'Cpu']
export const postTopics = ['Company news', 'Project stories', 'Water', 'Solar', 'Machine monitoring']
const slug: Field = { name: 'slug', label: 'Web address', type: 'slug', help: 'Leave empty to create it from the title.' }
const bodyHelp = 'Leave an empty line between paragraphs. Start a line with ## for a heading, or * for a bullet.'

export const collections: Collection[] = [
  {
    name: 'products', label: 'Products', singular: 'product', titleField: 'title', detail: 'category', image: 'image', publicPath: '/products', ordered: true,
    description: 'Shown on the products page. Models with a daily capacity also appear in the product finder, sorted by the number of people they can reach.',
    fields: [
      { name: 'title', label: 'Name', type: 'text', required: true, max: 80 }, slug,
      { name: 'category', label: 'Category', type: 'select', required: true, options: rangeNames, help: 'Decides which part of the products page it appears in.' },
      { name: 'maker', label: 'Made by', type: 'text', max: 80 },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true, max: 260, help: 'One or two sentences for cards and search results.' },
      { name: 'body', label: 'Description', type: 'body', help: bodyHelp },
      { name: 'bestFor', label: 'Best for', type: 'text', max: 60, help: 'A few words, such as Health post or school.' },
      { name: 'sizes', label: 'Models and litres of drinking water a day', type: 'pairs', numeric: true, help: 'Model on the left, litres a day on the right. The site turns the litres into a number of people. Leave empty if it is sized for each project.' },
      { name: 'needs', label: 'Shown in the product finder for', type: 'checks', options: needs },
      { name: 'doses', label: 'Surface disinfectant a day', type: 'pairs', numeric: true, help: 'Strength on the left, such as 0.1%, and litres a day on the right. Adds the product to the disinfectant section on the home page.' },
      { name: 'image', label: 'Main photo', type: 'image' },
      { name: 'gallery', label: 'More photos', type: 'gallery' },
      { name: 'features', label: 'Key points', type: 'list', help: 'One per line.' },
      { name: 'specs', label: 'Specifications', type: 'pairs' },
    ],
  },
  {
    name: 'services', label: 'Services', singular: 'service', titleField: 'title', detail: 'area', image: 'image', publicPath: '/services', ordered: true,
    description: 'What Ever Spark does, grouped into energy, water and support across the site.',
    fields: [
      { name: 'title', label: 'Name', type: 'text', required: true, max: 80 }, slug,
      { name: 'area', label: 'Area', type: 'select', required: true, options: ['Energy', 'Water', 'Support'], help: 'Decides which section and page it appears in.' },
      { name: 'icon', label: 'Icon', type: 'select', required: true, options: serviceIcons },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true, max: 260 },
      { name: 'body', label: 'Description', type: 'body', help: bodyHelp },
      { name: 'points', label: 'What is included', type: 'list', help: 'One per line.' },
      { name: 'image', label: 'Photo', type: 'image' },
    ],
  },
  {
    name: 'projects', label: 'Projects', singular: 'project', titleField: 'title', detail: 'location', image: 'image', publicPath: '/projects', ordered: true,
    description: 'Case studies of completed work.',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, max: 120 }, slug,
      { name: 'client', label: 'Client and partners', type: 'text', max: 160 },
      { name: 'location', label: 'Location', type: 'text', required: true, max: 160 },
      { name: 'year', label: 'Year or period', type: 'text', max: 40 },
      { name: 'metric', label: 'Key result', type: 'text', max: 60, help: 'A short fact with a number, such as 17 systems commissioned.' },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true, max: 300 },
      { name: 'body', label: 'Story', type: 'body', help: bodyHelp },
      { name: 'results', label: 'Results', type: 'list', help: 'One per line.' },
      { name: 'image', label: 'Main photo', type: 'image' },
      { name: 'gallery', label: 'More photos', type: 'gallery' },
      { name: 'featured', label: 'Show on the home page', type: 'toggle' },
    ],
  },
  {
    name: 'regions', label: 'Coverage', singular: 'region', titleField: 'title', detail: 'note', ordered: true,
    description: 'The list of places where you have worked, with a site count for each.',
    fields: [
      { name: 'title', label: 'Region or country', type: 'text', required: true, max: 60 },
      { name: 'sites', label: 'Number of sites', type: 'number', required: true },
      { name: 'note', label: 'Work done there', type: 'text', max: 160 },
    ],
  },
  {
    name: 'posts', label: 'Blog', singular: 'article', titleField: 'title', detail: 'date', image: 'image', publicPath: '/blog',
    description: 'Articles for the blog, newest first. The latest three also appear on the home page.',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, max: 120 }, slug,
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'topic', label: 'Topic', type: 'select', required: true, options: postTopics, help: 'Visitors can filter the blog by topic.' },
      { name: 'author', label: 'Author', type: 'text', max: 80 },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true, max: 260, help: 'One or two sentences for the blog list and search results.' },
      { name: 'image', label: 'Main photo', type: 'image' },
      { name: 'body', label: 'Article', type: 'body', required: true, help: `${bodyHelp} For bold, write **words**. For a link, write [words](https://example.com).` },
      { name: 'gallery', label: 'More photos', type: 'gallery', help: 'Shown under the article.' },
    ],
  },
  {
    name: 'partners', label: 'Partners', singular: 'partner', titleField: 'title', detail: 'kind', image: 'image', ordered: true,
    description: 'Logos of technology partners, clients and implementing partners.',
    fields: [
      { name: 'title', label: 'Name', type: 'text', required: true, max: 80 },
      { name: 'kind', label: 'Type', type: 'select', required: true, options: ['Technology partner', 'Client or implementing partner'] },
      { name: 'url', label: 'Website', type: 'url' },
      { name: 'image', label: 'Logo', type: 'image', required: true, help: 'Works best on a white or clear background.' },
    ],
  },
  {
    name: 'team', label: 'Team', singular: 'team member', titleField: 'title', detail: 'role', image: 'image', ordered: true,
    description: 'People shown on the about page.',
    fields: [
      { name: 'title', label: 'Full name', type: 'text', required: true, max: 80 },
      { name: 'role', label: 'Role', type: 'text', required: true, max: 80 },
      { name: 'bio', label: 'Short description', type: 'textarea', max: 240 },
      { name: 'image', label: 'Portrait', type: 'image' },
    ],
  },
  {
    name: 'faqs', label: 'Questions', singular: 'question', titleField: 'title', detail: 'answer', ordered: true,
    description: 'Common questions and answers. Search engines read these too.',
    fields: [
      { name: 'title', label: 'Question', type: 'text', required: true, max: 160 },
      { name: 'answer', label: 'Answer', type: 'textarea', required: true, max: 700 },
      { name: 'page', label: 'Shown on', type: 'select', required: true, options: ['Home page', 'Water disinfection page'] },
    ],
  },
]
export const collection = (name: string) => collections.find((c) => c.name === name)

export const settingsGroups: { title: string; fields: Field[] }[] = [
  { title: 'Home page', fields: [
    { name: 'heroTitle', label: 'Main heading', type: 'textarea', required: true, max: 90, help: 'Press Enter where the line should break.' },
    { name: 'heroText', label: 'Text under the heading', type: 'textarea', required: true, max: 260 },
    { name: 'heroEnergyImage', label: 'Solar photo', type: 'image', required: true, help: 'Shown in the solar section and on the solar page.' },
    { name: 'heroImages', label: 'Main photos', type: 'gallery', required: true, max: 5, help: 'Up to 5. They change every 5 seconds beside the main heading, in this order. Tall photos work best.' },
    { name: 'heroImage', label: 'Water photo', type: 'image', required: true, help: 'Shown at the top of the water page.' },
    { name: 'tagline', label: 'Large statement', type: 'textarea', required: true, max: 220 },
  ] },
  { title: 'About page', fields: [
    { name: 'aboutImage', label: 'Photo beside “Why we started”', type: 'image', required: true, help: 'Wide photos work best.' },
  ] },
  { title: 'Company figures', fields: [
    { name: 'stats', label: 'Figures', type: 'pairs', help: 'The number on the left, what it counts on the right. Shown under the main heading.' },
  ] },
  { title: 'Contact details', fields: [
    { name: 'phones', label: 'Phone numbers', type: 'list', required: true, help: 'One per line. The first is used for call buttons.' },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'address', label: 'Address', type: 'textarea', required: true, max: 240 },
    { name: 'hours', label: 'Opening hours', type: 'list', help: 'One per line.' },
    { name: 'linkedin', label: 'LinkedIn page', type: 'url' },
  ] },
  { title: 'Search and sharing', fields: [
    { name: 'seoTitle', label: 'Page title', type: 'text', required: true, max: 70 },
    { name: 'seoDescription', label: 'Description', type: 'textarea', required: true, max: 170 },
  ] },
]
