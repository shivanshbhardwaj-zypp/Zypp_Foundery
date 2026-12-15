export const SECTORS = [
  ['⚙', 'EV servicing'], ['ϟ', 'Battery & charging'], ['⌘', 'AI & fleet tech'], ['₹', 'Gig fintech'],
  ['✦', 'Skilling'], ['▣', 'Last-mile logistics'], ['◎', 'Gig worker services'], ['♻', 'Circularity'],
]

export const STOPS = [
  ['Apply', 'Share what you built, what you learned and what you want to build next.'],
  ['Team review', 'The Zypp team reads your story and your 90-second video.'],
  ['Conversations', 'Shortlisted founders meet the team, founder to founder.'],
  ['Pilot or partnership', 'Explore a pilot, co-build or partnership. Funding depends on fit and diligence.'],
]

export const BRING = [
  ['01 / Distribution', "Explore access to Zypp's fleet and gig ecosystem.", 'Your idea, in front of riders and partners already on the road.'],
  ['02 / Co-build', 'Test ideas and explore operational and technology support.', 'Pilot with real operations, not slideware.'],
  ['03 / Capital', 'Explore funding and strategic partnerships, subject to diligence.', 'Funding is possible, never promised. It depends on fit and diligence.'],
]

export const FAQS = [
  ['Do I need a running startup?', 'No. Founders whose ventures have shut down are welcome.'],
  ['Is funding guaranteed?', 'No. Partnerships and funding depend on mutual fit, diligence and agreement.'],
  ['Can I bring my own idea?', 'Absolutely. The sectors above are illustrative.'],
]

// form steps; max lengths match apps-script/Code.gs
const t = (id, label, extra = {}) => ({ id, label, max: 3000, area: true, required: true, ...extra })
export const STEPS = [
  { title: 'About you', fields: [
    { id: 'name', label: 'Full name', max: 120, required: true, auto: 'name' },
    { id: 'email', label: 'Email', max: 200, required: true, type: 'email', auto: 'email' },
    { id: 'phone', label: 'Mobile / WhatsApp', max: 30, required: true, type: 'tel', auto: 'tel' },
    { id: 'city', label: 'Current city', max: 80, required: true, auto: 'address-level2' },
    { id: 'linkedin', label: 'LinkedIn', max: 300, type: 'url' },
  ] },
  { title: "What you've built", fields: [
    t('venture', 'Previous / current venture and your role'),
    t('traction', 'Peak traction: revenue, customers, team, capital raised'),
    t('lessons', 'What happened and what did you learn?'),
  ] },
  { title: 'What comes next', fields: [
    t('idea', 'What would you like to build next?'),
    t('fit', 'Why you, and why Zypp?'),
    { id: 'availability', label: 'When could you start?', max: 200 },
  ] },
  { title: 'Show us', fields: [
    { id: 'resume', label: 'Resume / founder profile link', max: 500, required: true, type: 'url' },
    { id: 'deck', label: 'Pitch deck link (optional)', max: 500, type: 'url' },
    { id: 'video', label: '60–90 second founder video link', max: 500, required: true, type: 'url', wide: true, placeholder: 'Drive / Loom / unlisted YouTube' },
  ], note: 'Ensure reviewers can access your links. Do not include confidential third-party information.' },
]
export const FIELDS = STEPS.flatMap(s => s.fields)

// same rules as the Apps Script, so the charge meter and the server agree
export function fieldOk(f, v = '') {
  v = v.trim()
  if (!v) return !f.required
  if (v.length > f.max) return false
  if (f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  if (f.type === 'url') return /^https?:\/\/\S+$/i.test(v)
  return true
}
