import type { InternshipPosting, JobPosting } from '@/lib/server/api';
import { generateJobPostingSchema } from '@/lib/schema';

const employmentTypes: Record<string, string> = {
  fulltime: 'FULL_TIME',
  parttime: 'PART_TIME',
  contract: 'CONTRACTOR',
  contractor: 'CONTRACTOR',
  freelance: 'CONTRACTOR',
  intern: 'INTERN',
  internship: 'INTERN',
  temporary: 'TEMPORARY',
  seasonal: 'SEASONAL',
  volunteer: 'VOLUNTEER',
  perdiem: 'PER_DIEM',
  other: 'OTHER',
};

function getJobLocation(location?: string) {
  const address = location?.trim();
  if (!address || /^(remote|fully remote|work from home|wfh|hybrid|on[- ]?site|anywhere|n\/a)$/i.test(address)) {
    return undefined;
  }

  // A standalone city label can be used as locality. Keep composite addresses
  // as text to avoid inferring a country or assigning parts to the wrong fields.
  return {
    '@type': 'Place',
    address: /^[\p{L}][\p{L}\p{M} .'-]*$/u.test(address)
      ? { '@type': 'PostalAddress', addressLocality: address }
      : address,
  };
}

function isValidIsoDate(value: string) {
  const date = value.match(/^\d{4}-\d{2}-\d{2}(?=$|T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?$)/)?.[0];
  return date && Number.isFinite(Date.parse(value)) &&
    new Date(date).toISOString().slice(0, 10) === date;
}

function getValidThrough(item: JobPosting | InternshipPosting) {
  const deadline = [item.validThrough, item.deadline, item.applicationDeadline, item.expiresAt, item.closingDate]
    .map((value) => typeof value === 'string' ? value.trim() : '')
    .find(isValidIsoDate);
  if (deadline) return deadline;

  const datePosted = typeof item.createdAt === 'string' ? item.createdAt.trim() : '';
  if (!isValidIsoDate(datePosted)) return undefined;

  // Give open-ended postings a 365-day schema fallback.
  return new Date(Date.parse(datePosted) + 365 * 24 * 60 * 60 * 1000).toISOString();
}

const amount = String.raw`(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3}|\d+)(?:\.\d+)?`;
const payPattern = new RegExp(
  String.raw`^(₹|[A-Z]{3})\s*(${amount})(?:\s*[-–—]\s*(?:\1\s*)?(${amount}))?\s*(?:(?:/\s*|per\s+)(hour|day|week|month|year)|(LPA))$`,
  'i',
);

function getBaseSalary(pay?: string) {
  const match = pay?.trim().match(payPattern);
  if (!match) return undefined;

  const [, denomination, lower, upper, period, lpa] = match;
  const currency = denomination === '₹' ? 'INR' : denomination.toUpperCase();
  if (!Intl.supportedValuesOf('currency').includes(currency) || (lpa && currency !== 'INR')) {
    return undefined;
  }

  const toAmount = (value: string) => Number(value.replace(/,/g, '')) * (lpa ? 100_000 : 1);
  const minValue = toAmount(lower);
  const maxValue = upper ? toAmount(upper) : minValue;
  if (!Number.isFinite(maxValue) || minValue > maxValue) return undefined;

  return {
    '@type': 'MonetaryAmount',
    currency,
    value: {
      '@type': 'QuantitativeValue',
      unitText: lpa ? 'YEAR' : period.toUpperCase(),
      ...(upper ? { minValue, maxValue } : { value: minValue }),
    },
  };
}

export function getCareerPostingSchema(
  item: JobPosting | InternshipPosting,
  url: string,
  isJob: boolean,
) {
  const job = isJob ? item as JobPosting : undefined;
  const internship = isJob ? undefined : item as InternshipPosting;
  const type = job?.jobType ?? internship?.internshipType;
  const key = typeof type === 'string' ? type.toLowerCase().replace(/[^a-z]/g, '') : '';
  const employmentType = Object.hasOwn(employmentTypes, key) ? employmentTypes[key] : undefined;

  return generateJobPostingSchema({
    url,
    title: item.title,
    description: item.description,
    company: item.company,
    jobLocation: getJobLocation(item.location),
    employmentType: employmentType || (isJob ? 'FULL_TIME' : 'INTERN'),
    datePosted: item.createdAt,
    validThrough: getValidThrough(item),
    baseSalary: getBaseSalary(job?.salary ?? internship?.stipend),
    skills: (Array.isArray(item.skills) ? item.skills.join(', ') : item.skills) || undefined,
    qualifications: item.requirements || undefined,
  });
}
