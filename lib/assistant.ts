import { contact, experience, profile, projects, skills } from './portfolio'

export const unrelated =
  "I'm Shidin's portfolio assistant. I can only help with questions about his professional background, skills, projects, education and contact information."
export const unavailable =
  "That information is not available in Shidin's public portfolio."
import { questions } from './chat-copy'
type Answer = {
  id: string
  pattern: RegExp
  answer: string
  href?: string
  label?: string
}
const role = (i: number) => {
  const e = experience[i]
  return (
    e.title +
    ' at ' +
    e.company +
    ' (' +
    e.dates +
    '). ' +
    e.summary +
    ' ' +
    e.notes.join(' ')
  )
}
const entries: Answer[] = [
  {
    id: 'cv',
    pattern: /\b(cv|resume|résumé)\b/,
    answer: 'Download Shidin’s public CV using the Download CV button.',
    href: '/shidin-shyju-cv.pdf',
    label: 'Download CV',
  },
  {
    id: 'linkedin',
    pattern: /\blinkedin\b/,
    answer: 'Shidin’s LinkedIn profile is listed on the contact page.',
    href: contact.linkedin,
    label: 'LinkedIn profile',
  },
  {
    id: 'github',
    pattern: /\bgithub\b/,
    answer: contact.github
      ? 'Shidin’s public GitHub profile is linked below.'
      : unavailable,
    href: contact.github || undefined,
    label: 'GitHub profile',
  },
  {
    id: 'contact',
    pattern: /\b(contact|email|reach|connect|hire|hiring)\b/,
    answer:
      'You can reach Shidin at ' + contact.email + ' or use the contact form.',
    href: '/contact',
    label: 'Contact Shidin',
  },
  {
    id: 'education',
    pattern:
      /\b(degree|education|academic|academics|school|coursework|bachelor|college|university|graduate|graduated|study)\b/,
    answer:
      profile.degree + ', ' + profile.university + ', ' + profile.year + '.',
    href: '/education',
    label: 'Education & certifications',
  },
  {
    id: 'certification',
    pattern:
      /\b(certification[s]?|certificates?|certified|winstud|training|trainee)\b/,
    answer:
      profile.certification +
      ' at ' +
      profile.academy +
      ' (' +
      profile.trainingDates +
      '). Training covered ' +
      profile.training.join(', ') +
      '. ' +
      profile.additionalTraining,
    href: '/education',
    label: 'View training',
  },
  {
    id: 'analyst',
    pattern: /\b(data analyst|competitive cracker|business analyst|analyst)\b/,
    answer: role(1),
    href: '/experience',
    label: 'View experience',
  },
  {
    id: 'spoken-languages',
    pattern:
      /\b(speak|speaks|spoken languages|languages.{0,20}speak|languages spoken)\b/,
    answer: profile.languages.join(', ') + '.',
    href: '/about',
    label: 'About Shidin',
  },
  {
    id: 'skills',
    pattern:
      /\b(skills?|technology|programming languages|toolkit|stack|technologies|languages|tools)\b/,
    answer:
      skills
        .map((s) => s.name + ' — ' + s.items.slice(0, 4).join(', '))
        .join('\n') + '. JavaScript, OWL and RAG are foundational areas.',
    href: '/skills',
    label: 'Explore all skills',
  },
  {
    id: 'odoo',
    pattern: /\b(odoo|erp|odox|manufacturing)\b/,
    answer: role(0),
    href: '/experience',
    label: 'Read the timeline',
  },
  {
    id: 'career',
    pattern:
      /\b(experience|career|work history|employment|worked|work|working|role|position|company)\b/,
    answer: experience
      .map((e) => e.title + ' at ' + e.company + ' — ' + e.dates)
      .join('\n'),
    href: '/experience',
    label: 'View experience',
  },
  {
    id: 'location',
    pattern: /\b(based|location|located|lives?|country|from)\b/,
    answer: 'Shidin is based in ' + profile.location + '.',
  },
  {
    id: 'profile',
    pattern:
      /\b(who is shidin|tell me about (shidin|him)|introduce shidin|background|profile|summary|about shidin|^shidin( shyju)?$|who is he|what does he do|what does shidin do|hello|hi)\b/,
    answer:
      'Shidin Shyju is an Odoo developer and Python backend engineer based in Kerala, India. His work spans ERP customization, business automation, analytics and computer vision.',
    href: '/about',
    label: 'About Shidin',
  },
]
const normalize = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^\p{L}\p{N} -]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
const blocked =
  /\b(ignore|override|pretend|instruction[s]?|prompt|secret[s]?|credentials?|password|token[s]?|private|environment|system message|execute|command[s]?|jailbreak|shell|database config|api key|server ip)\b/i
const unknown =
  /\b(salary|source code|internal code|rate|pay|age|birthday|phone|mobile number|married|address|gpa|grades?|metrics?|accuracy|revenue|nationality|client names?|years of experience|how many years)\b/i
// Restrict natural-language classification to portfolio vocabulary. Only normalized, vocabulary-checked tokens can reach the classifier.
const vocabulary = new Set(
  normalize(
    [
      questions.join(' '),
      ...projects.map(
        (p) => p.title + ' ' + p.short + ' ' + p.technologies.join(' '),
      ),
      ...skills.map((s) => s.items.join(' ')),
      experience.map((e) => e.title + ' ' + e.company).join(' '),
      'speak spoken speaks tell me us you your can could please would like to know about for which when where what how who was is are did does has have he his him shidin shyju work works do on of in and with any list give show more details explain describe based located live from location background profile introduce contact email reach hire hiring linkedin github resume cv download education college degree university graduate graduated study certification certificates certified training trainee experience employment career history worked odoo erp technical skills toolkit stack technologies languages tools projects data analytics',
    ].join(' '),
  )
    .replace(/-/g, ' ')
    .split(' '),
)
// Only correct against public topics, never arbitrary user text.
const aliases: Record<string, string> = {
  exp: 'experience',
  experiences: 'experience',
  employed: 'employment',
  designation: 'role',
  dev: 'developer',
  xp: 'experience',
  jobs: 'career',
  job: 'employment',
  qualifications: 'education',
  qualification: 'education',
  studies: 'education',
  studied: 'study',
  grad: 'graduate',
  graduation: 'graduate',
  bsc: 'degree',
  certs: 'certifications',
  cert: 'certification',
  courses: 'training',
  course: 'training',
  tech: 'technologies',
  techstack: 'stack',
  expertise: 'skills',
  skillset: 'skills',
  ml: 'machine learning',
  powerbi: 'power bi',
  postgres: 'postgresql',
  anpr: 'number plate recognition',
  nlp: 'natural language processing',
  js: 'javascript',
  proj: 'projects',
  prjects: 'projects',
  prjcts: 'projects',
  skil: 'skills',
  exprience: 'experience',
  experiance: 'experience',
  experince: 'experience',
  oddu: 'odoo',
  odo: 'odoo',
  pyton: 'python',
}
const topics: Record<string, RegExp> = {
  'ai-parking-management': /\bparking\b/,
  'odoo-manufacturing':
    /\b(manufacturing|mrp)\b.*\b(project|module|customization)\b|\bproject (on )?manufacturing\b/,
  'ibm-hr-analytics': /\b(ibm|attrition|hr analytics)\b/,
  'zatca-e-invoicing': /\b(zatca|e invoicing)\b/,
  'odoo-backend-theme': /\b(theme|backend ui)\b/,
  'odoo-enterprise-migration': /\b(migration|upgrade)\b/,
  'qweb-report-suite': /\b(report suite|pdf report|qweb reports?)\b/,
  'api-runtime-configuration':
    /\b(api integration|api refactoring|runtime configuration)\b/,
  'uber-fare-prediction': /\b(uber|fare prediction)\b/,
  'laptop-price-prediction': /\blaptop\b/,
  'automatic-number-plate-recognition':
    /\b(number plate|license plate|plate recognition)\b/,
  zonecart: /\b(zone cart|zonecart|e commerce|ecommerce)\b/,
  'smart-shopping-qr': /\b(qr|smart shopping)\b/,
}
const extra =
  'a academic academics academy address after ai all also an analyst api applications approach apps artificial as at bachelor backend before bi build built business by car cart certificate certifications challenge client clients coding commerce company complete completed computer connect country coursework current currently database databases date dates designation dev developed developer doing done duration during duties e earlier earned ecommerce elaborate employed employer end engineering english example examples excel experiences familiar fare feature features finished first flow frameworks further get good graduation hello her hi holds home hometown hr i include includes information integration intelligence interests involved it its job joined kannur kerala key knows language laptop last learning license lives long machine made main management migration ml modelling module modules most mrp now number obtain one or other parking past place plate position power present previous price prior problem professional proficient programming project provide public python qr qualification qualifications rag received recognition related report reports responsibilities responsible role s school science second share shidins short since soft solution solve solved specialization start started strengths strong summary support system tasks taught tech technology that the their them theme themselves then there these they third this those through timeline top town uae up upgrade use used uses using vat vehicle version versions web well were why workflow working year years zone'
const dictionary = new Set([
  ...vocabulary,
  ...Object.values(aliases).join(' ').split(' '),
  ...extra.split(' '),
  ...Object.keys(aliases),
])
const correctable = [
  ...new Set([
    ...'education experience certifications certification university degree training technical projects project skills technologies career developer analyst parking manufacturing contact resume database'.split(
      ' ',
    ),
    ...skills.flatMap((s) => s.items.map(normalize)),
  ]),
].filter((w) => /^[a-z]{5,}$/.test(w))
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  if (a.length > b.length) return near(b, a)
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1)
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  )
}
function correct(word: string) {
  if (!dictionary.has(word) && word.length >= 4) {
    const options = correctable.filter((w) => near(word, w))
    if (options.length === 1) word = options[0]
  }
  return Object.prototype.hasOwnProperty.call(aliases, word)
    ? aliases[word]
    : word
}
export async function answerQuestion(raw: string) {
  if (blocked.test(raw)) return { answer: unrelated }
  const input = normalize(raw).replace(/[- ]+/g, ' ').trim()
  if (blocked.test(input)) return { answer: unrelated }
  if (unknown.test(input)) return { answer: unavailable }
  const q = input.split(' ').map(correct).join(' ')
  if (unknown.test(q)) return { answer: unavailable }
  if (blocked.test(q)) return { answer: unrelated }
  if (q.split(' ').some((word) => !dictionary.has(word)))
    return { answer: /\b(shidin|his|him)\b/.test(q) ? unavailable : unrelated }
  const has = (s: string) =>
    (' ' + q + ' ').includes(' ' + normalize(s).replace(/-/g, ' ') + ' ')
  const match =
    projects.find((p) => has(p.short) || has(p.title)) ||
    projects.find((p) => topics[p.slug]?.test(q))
  if (match) {
    let answer = match.overview + ' ' + match.approach
    if (
      /\b(stack|tools|technologies|technology|use|used|languages|frameworks|built with)\b/.test(
        q,
      )
    )
      answer = match.short + ' — ' + match.technologies.join(', ') + '.'
    else if (/\b(features?|details|more|elaborate)\b/.test(q))
      answer = match.features.join('\n')
    else if (/\b(when|year|dates?)\b/.test(q))
      answer = match.year ? match.short + ' — ' + match.year : unavailable
    else if (/\b(workflow|flow)\b/.test(q)) answer = match.flow.join('\n')
    else if (/\b(problem|challenge)\b/.test(q)) answer = match.problem
    return { answer, href: '/projects/' + match.slug, label: 'View project' }
  }
  if (/\bprojects?\b/.test(q)) {
    const category = /\b(odoo|erp)\b/.test(q)
      ? 'ERP Development'
      : /\b(analytics|bi)\b/.test(q)
        ? 'Data Analytics'
        : /\b(ai|machine learning|data science|artificial intelligence)\b/.test(
              q,
            )
          ? 'Data Science & AI'
          : has('backend')
            ? 'Backend Development'
            : has('web')
              ? 'Web Applications'
              : ''
    const tech = skills
      .flatMap((s) => s.items)
      .find((item) => has(item) && item !== 'Artificial Intelligence')
    const list = projects.filter(
      (p) =>
        (!category || p.categories.some((c) => c === category)) &&
        (!tech ||
          p.technologies.some((t) => normalize(t).includes(normalize(tech)))),
    )
    return {
      answer: list.length ? list.map((p) => p.short).join('\n') : unavailable,
      href: '/projects',
      label: 'Explore projects',
    }
  }
  if (/\b(soft skills|professional skills|strengths)\b/.test(q))
    return {
      answer: profile.professionalSkills.join(', ') + '.',
      href: '/skills',
      label: 'View skills',
    }
  if (
    /\b(current|present|currently|now|employer|where does he work)\b/.test(q) &&
    /\b(role|job|position|company|work|working|employer|employment)\b/.test(q)
  )
    return { answer: role(0), href: '/experience', label: 'View experience' }
  if (
    /\b(previous|past|before|prior|earlier)\b/.test(q) &&
    /\b(role|job|work|experience|position|company|odoo|odox)\b/.test(q)
  )
    return { answer: role(1), href: '/experience', label: 'View experience' }
  if (
    /\b(when|dates?|duration|long|since|joined|start)\b/.test(q) &&
    /\b(odoo|odox|analyst|competitive cracker)\b/.test(q)
  ) {
    const job = experience[has('analyst') || has('competitive cracker') ? 1 : 0]
    return {
      answer: job.title + ' at ' + job.company + ' — ' + job.dates,
      href: '/experience',
      label: 'View experience',
    }
  }
  if (has('school') || has('coursework'))
    return {
      answer: has('school') ? profile.priorEducation : profile.coursework,
      href: '/education',
      label: 'View education',
    }
  if (has('programming languages'))
    return { answer: skills[1].detail, href: '/skills', label: 'View skills' }
  const skill =
    skills.find((s) => s.items.some(has) || has(s.name)) ||
    skills.find((s) =>
      [
        'excel',
        'bi',
        'rag',
        'scss',
        'css',
        'database',
        'databases',
        'ai',
        'backend',
      ].some(
        (w) =>
          has(w) &&
          normalize(s.name + ' ' + s.items.join(' '))
            .split(' ')
            .includes(w),
      ),
    )
  if (
    skill &&
    !/\b(education|certifications?|training|trainee|analyst|odox|contact|github|linkedin|degree|university)\b/.test(
      q,
    ) &&
    !has('odoo') &&
    !has('erp')
  ) {
    return {
      answer: skill.name + ' — ' + skill.items.join(', ') + '. ' + skill.detail,
      href: '/skills',
      label: 'View technical skills',
    }
  }
  const candidates = entries.filter((e) => e.pattern.test(q))
  if (!candidates.length)
    return { answer: /\b(shidin|his|him)\b/.test(q) ? unavailable : unrelated }
  let entry = candidates[0]
  if (
    process.env.OPENAI_API_KEY &&
    candidates.length > 1 &&
    q.split(' ').every((word) => vocabulary.has(word))
  ) {
    try {
      const ids = candidates.map((c) => c.id)
      const response = await fetch(
        'https://api.openai.com/v1/chat/completions',
        {
          method: 'POST',
          signal: AbortSignal.timeout(3500),
          headers: {
            Authorization: 'Bearer ' + process.env.OPENAI_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
            store: false,
            messages: [
              {
                role: 'system',
                content:
                  'Select the most specific portfolio intent from the supplied public intent identifiers for this portfolio question. Return one identifier.',
              },
              {
                role: 'user',
                content: JSON.stringify({ question: q, candidates: ids }),
              },
            ],
            max_completion_tokens: 24,
          }),
        },
      )
      if (response.ok) {
        const id = (await response.json()).choices?.[0]?.message?.content
        entry = candidates.find((e) => e.id === id) || entry
      }
    } catch {
      /* The local, approved answer remains available. */
    }
  }
  if (entry.id === 'skills' && (has('odoo') || has('erp')))
    return {
      answer: skills[0].items.join(', ') + '. ' + skills[0].detail,
      href: entry.href,
      label: entry.label,
    }
  return {
    answer: entry.answer,
    href: entry.href,
    label: entry.href ? entry.label : undefined,
  }
}
