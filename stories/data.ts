export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const calls = {
  answered: [42, 51, 47, 58, 63, 29, 18],
  missed: [6, 4, 9, 5, 3, 7, 2],
  callbacks: [3, 2, 5, 4, 2, 4, 1],
}

export const revenue = [8.2, 9.1, 10.4, 9.8, 11.6, 12.9, 13.4, 12.1, 14.8, 15.2, 16.9, 18.4].map(value => value * 1_000_000)

export const visits = [312, 298, 341, 362, 388, 401, 376, 359, 412, 438, 461, 492]

export const services = [
  { name: 'Cleaning', value: 412, tone: 'primary' as const },
  { name: 'Fillings', value: 286, tone: 'info' as const },
  { name: 'Implants', value: 94, tone: 'positive' as const },
  { name: 'Braces', value: 71, tone: 'warning' as const },
  { name: 'Whitening', value: 58, tone: 'neutral' as const },
]

export const funnel = [
  { name: 'Leads', value: 1240 },
  { name: 'Calls', value: 860 },
  { name: 'Booked', value: 512 },
  { name: 'Visited', value: 431 },
  { name: 'Paid', value: 388 },
]

export const hours = ['9', '10', '11', '12', '13', '14', '15', '16', '17', '18']

export const load: [number, number, number][] = days.flatMap((_, y) => hours.map((__, x) => [x, y, Math.round(((x * 7 + y * 13) % 17) + (y < 5 ? 6 : 1))] as [number, number, number]))

export const yearOfVisits: [string, number][] = Array.from({ length: 365 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 0, 1 + index))
  const weekday = date.getUTCDay()
  return [date.toISOString().slice(0, 10), weekday === 0 ? 0 : ((index * 37) % 23) + (weekday === 6 ? 2 : 8)]
})

export const doctors = [
  { name: 'Anna', data: [92, 81, 88, 74, 95], tone: 'primary' as const },
  { name: 'Armen', data: [78, 93, 71, 89, 82], tone: 'info' as const },
]

export const skills = [
  { name: 'Rating', max: 100 },
  { name: 'Visits', max: 100 },
  { name: 'Return', max: 100 },
  { name: 'On time', max: 100 },
  { name: 'Revenue', max: 100 },
]

export const branches = [
  {
    name: 'Yerevan',
    children: [
      { name: 'Kentron', value: 420, tone: 'primary' as const },
      { name: 'Arabkir', value: 310, tone: 'primary' as const },
      { name: 'Davtashen', value: 120, tone: 'primary' as const },
    ],
  },
  {
    name: 'Gyumri',
    children: [
      { name: 'Center', value: 180, tone: 'info' as const },
      { name: 'Ani', value: 90, tone: 'info' as const },
    ],
  },
  { name: 'Vanadzor', value: 140, tone: 'positive' as const },
]

export const flow = {
  nodes: [
    { name: 'Instagram', tone: 'primary' as const },
    { name: 'Google', tone: 'info' as const },
    { name: 'Referral', tone: 'positive' as const },
    { name: 'Call' },
    { name: 'Website form' },
    { name: 'Visit', tone: 'positive' as const },
    { name: 'Lost', tone: 'negative' as const },
  ],
  links: [
    { source: 'Instagram', target: 'Call', value: 210 },
    { source: 'Instagram', target: 'Website form', value: 140 },
    { source: 'Google', target: 'Call', value: 180 },
    { source: 'Google', target: 'Website form', value: 260 },
    { source: 'Referral', target: 'Call', value: 120 },
    { source: 'Call', target: 'Visit', value: 390 },
    { source: 'Call', target: 'Lost', value: 120 },
    { source: 'Website form', target: 'Visit', value: 290 },
    { source: 'Website form', target: 'Lost', value: 110 },
  ],
}

export const quotes: [number, number, number, number][] = [
  [410, 418, 402, 425],
  [418, 412, 405, 422],
  [412, 431, 409, 436],
  [431, 428, 420, 439],
  [428, 444, 425, 450],
  [444, 439, 433, 452],
  [439, 456, 437, 461],
  [456, 451, 445, 463],
  [451, 466, 448, 470],
  [466, 472, 459, 480],
]

export const quoteDays = ['Nov 23', 'Nov 24', 'Nov 25', 'Nov 26', 'Nov 27', 'Nov 30', 'Dec 1', 'Dec 2', 'Dec 3', 'Dec 4']

export const patients = [
  { name: 'New', data: [[24, 1.8, 12], [31, 2.4, 18], [38, 2.1, 9], [45, 3.2, 22], [52, 2.9, 14], [29, 1.5, 7]] as [number, number, number][], tone: 'primary' as const },
  { name: 'Returning', data: [[36, 4.1, 26], [44, 5.2, 31], [58, 4.6, 19], [63, 6.1, 35], [41, 3.8, 16], [67, 5.4, 28]] as [number, number, number][], tone: 'positive' as const },
]
