// The sums behind Fair Share. Money is counted in paise, as whole numbers, never as rupees with decimals:
// in JavaScript 0.1 + 0.2 is 0.30000000000000004, but 10 + 20 is exactly 30. Nothing in this file draws
// anything, so check.mjs can test it on your computer, without a phone.

export const RUPEE = '\u20B9';                 // the rupee sign, written so that this file stays plain ASCII
export const TIPS = [0, 5, 10, 15];            // the tip choices, in per cent
export const MAX_PEOPLE = 50;
export const MAX_BILL_PAISE = 10000000;        // one lakh rupees: 1,00,000.00

// TODO 1: read the bill amount typed in the box, and give back { paise, error }.
//   readAmount('1250')       is { paise: 125000, error: '' }
//   readAmount(' 1,250.5 ')  is { paise: 125050, error: '' }   (spaces and commas do not count)
// When the text is not a good amount, paise is 0 and error is one of these messages:
//   nothing typed                         'Enter the bill amount.'
//   a minus sign in front                 'The amount cannot be below zero.'
//   letters, or more than two decimals    'Enter an amount like 1250 or 1250.50.'
//   0, or 0.00                            'The bill must be more than zero.'
//   more than MAX_BILL_PAISE              'That is more than this app can split.'
export function readAmount(text) {
  const clean = text.replace(/[\s,]/g, '');
  const fail = error => ({ paise: 0, error });
  if (!text.trim()) return fail('Enter the bill amount.');
  if (clean.startsWith('-')) return fail('The amount cannot be below zero.');
  if (!/^\d+(?:\.\d{0,2})?$/.test(clean)) return fail('Enter an amount like 1250 or 1250.50.');
  const [whole, fraction = ''] = clean.split('.');
  const paise = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  if (paise === 0) return fail('The bill must be more than zero.');
  if (paise > MAX_BILL_PAISE) return fail('That is more than this app can split.');
  return { paise, error: '' };
}

// TODO 2: read the number of people, and give back { people, error }.
//   readPeople('4') is { people: 4, error: '' }, and spaces around it do not count.
// When it is not a good number, people is 0 and error is one of these messages:
//   nothing typed                         'Enter how many people are paying.'
//   a minus sign in front                 'The number of people cannot be below zero.'
//   letters, or a number with a point     'Use a whole number of people, like 4.'
//   0                                     'At least one person has to pay.'
//   more than MAX_PEOPLE                  'This app splits between 50 people at most.'
export function readPeople(text) {
  const clean = text.trim();
  const fail = error => ({ people: 0, error });
  if (!clean) return fail('Enter how many people are paying.');
  if (clean.startsWith('-')) return fail('The number of people cannot be below zero.');
  if (!/^\d+$/.test(clean)) return fail('Use a whole number of people, like 4.');
  const people = Number(clean);
  if (people === 0) return fail('At least one person has to pay.');
  if (people > MAX_PEOPLE) return fail('This app splits between 50 people at most.');
  return { people, error: '' };
}

// Done for you: the - and + buttons. The number in the box, moved by step and kept between 1 and MAX_PEOPLE,
// as text for the box. If the box does not hold a whole number, it starts again from 1.
export function stepPeople(text, step) {
  const now = /^\d+$/.test(text.trim()) ? Number(text.trim()) : 1;
  return String(Math.min(MAX_PEOPLE, Math.max(1, now + step)));
}

// TODO 3: split the bill. The tip is tipPercent per cent of the bill, rounded to the nearest paisa
// (Math.round), and the total is the bill plus the tip. Give back
//   { tipPaise, totalPaise, eachPaise, onePaisaMore, extraPaise }
// Exact split (roundUp false): eachPaise is the total divided by people, rounded down, and onePaisaMore
// people pay one paisa more, so that the shares add up to the total exactly. extraPaise is 0.
// Round up (roundUp true): eachPaise is a whole number of rupees, the smallest that covers the total, and
// extraPaise is what the shares come to above the total. onePaisaMore is 0.
export function splitBill({ billPaise, tipPercent, people, roundUp }) {
  const tipPaise = Math.round(billPaise * tipPercent / 100);
  const totalPaise = billPaise + tipPaise;
  const eachPaise = roundUp ? Math.ceil(totalPaise / (people * 100)) * 100 : Math.floor(totalPaise / people);
  return { tipPaise, totalPaise, eachPaise,
    onePaisaMore: roundUp ? 0 : totalPaise % people,
    extraPaise: roundUp ? eachPaise * people - totalPaise : 0 };
}

// TODO 4: paise as rupees for the screen, with the rupee sign, Indian commas and two decimals:
//   formatRupees(125050) is the rupee sign followed by 1,250.50
//   formatRupees(12345650) is the rupee sign followed by 1,23,456.50
// In India the last three digits stay together, and the ones before them go in pairs: 1,23,45,678.
export function formatRupees(paise) {
  const whole = Math.floor(paise / 100).toString();
  const last = whole.slice(-3);
  const prefix = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return RUPEE + (prefix ? prefix + ',' : '') + last + '.' + String(paise % 100).padStart(2, '0');
}
