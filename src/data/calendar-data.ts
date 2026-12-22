/**
 * A calendar date written as 'YYYY-MM-DD'
 */
export type IsoDate = `${number}-${number}-${number}`;

/**
 * Parses an {@link IsoDate} as local midnight
 *
 * @param date The date to parse
 * @returns The date at local midnight
 *
 * @author Logan Gill
 */
export function parseIsoDate(date: IsoDate): Date {
    return new Date(`${date}T00:00:00`);
}

export interface CalendarInfo {
    startDate: IsoDate;
    endDate: IsoDate;
    topics: TopicInfo[];
    lectures: LectureInfo[];
    quizzes: QuizInfo[];
    possibleLectures: PossibleLectureInfo[];
    homework: HomeworkInfo[];
    labs: LabInfo[];
    skills: SkillInfo[];
    holidays: HolidayInfo[];
    officeHours: OfficeHourInfo[];
}

export interface TopicInfo {
    /** 1-based week number, counted from CalendarInfo.startDate */
    week: number;
    /** Last week this topic covers (inclusive). Defaults to `week` (one week) */
    endWeek?: number;
    /** Defaults to 'Week N' (or 'Weeks N–M') */
    label?: string;
    topic: string;
    /**
     * Which of the three pair programming sessions with a TA students book this week, if any.
     * The calendar shows the skills it covers, from {@link pairingSkills}, beside it.
     */
    pairing?: number;
}

export interface LectureInfo {
    label?: string;
    number: number;
    date: IsoDate;
    href?: string;
}

/**
 * The quiz given in class on a day, if any. It assesses the skills that open on it.
 */
export interface QuizInfo {
    label: string;
    date: IsoDate;
}

/**
 * A bonus lecture a section may give, listed on the calendar on `date` without a date of
 * its own. It gives no class page a date, and never counts as the current class.
 */
export interface PossibleLectureInfo {
    label: string;
    href: string;
    date: IsoDate;
}

export interface HomeworkInfo {
    label?: string;
    number: number;
    dueDate: IsoDate;
    href?: string;
}

export interface LabInfo {
    label: string;
    date: IsoDate;
    /** A practice lab's page. The lab that introduces crits has none. */
    href?: string;
    note?: string;
}

export interface SkillInfo {
    number: number;
    startDate: IsoDate;
    endDate: IsoDate;
}

/**
 * - 'no-class': a day off (e.g. Patriots' Day), and is skipped when computing skill ranges
 *   and office hours
 * - 'note': an annotation on an otherwise normal day (e.g. "Possible lectures this week:"),
 *   and is shown on the calendar but does not affect the schedule
 */
export type HolidayKind = 'no-class' | 'note';

export interface HolidayInfo {
    label: string;
    /** Defaults to 'no-class' */
    kind?: HolidayKind;
    /**
     * Only applies to 'no-class' holidays. When true, skills are still available (and shown)
     * on these days, so they count toward skill ranges. Defaults to false
     */
    skillsAvailable?: boolean;
    startDate: IsoDate;
    endDate?: IsoDate;
}

export type OfficeHourInfo = WeeklyOfficeHours | DateOfficeHours;
export type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';
export type OfficeHourType = 'online' | 'in-person' | 'both';

export interface WeeklyOfficeHours {
    kind: 'weekly';
    weekdays: Weekday[];
    startDate: IsoDate;
    endDate: IsoDate;
    skipDates?: IsoDate[]; // no-class holidays are skipped automatically
    times?: OfficeHourTime[];
}

export interface DateOfficeHours {
    kind: 'date';
    date: IsoDate; // replaces any weekly hours on this date
    times?: OfficeHourTime[];
}

/**
 * A time of day written as 'HH:MM' in 24-hour Eastern time (e.g. '19:00')
 */
export type IsoTime = `${number}:${number}`;

export interface OfficeHourTime {
    startTime: IsoTime;
    endTime: IsoTime;
    type?: OfficeHourType;
}

export type Skill = number;

/**
 * The skills each pair programming session covers, by session number. Each session's weeks
 * start after these skills open for assessment, so that students can attempt them first: a
 * student's results on them decide which version of each part of the problem they get (see
 * the syllabus's Pair Programming Sessions).
 */
export const pairingSkills: Record<number, Skill[]> = {
  1: [0, 1],
  2: [4, 5],
  3: [8, 9],
};

export const calendarData: CalendarInfo = {
    startDate: '2027-01-10',
    endDate: '2027-05-01',
    topics: [
        { week: 1, topic: 'Programming with Numbers, strings, images: IDE, interactions, operations on standard values' },
        { week: 2, topic: 'Definitions & functions: signatures, docstrings' },
        { week: 3, topic: 'Conditionals & tests; ethics; intro to tables: constructing, importing, extracting' },
        { week: 4, topic: 'Quiz 1; more on tables: filtering, transforming, tests' },
        { week: 5, pairing: 1, topic: 'Privacy analysis; cleaning data; task planning, visualization & summaries' },
        { week: 6, pairing: 1, topic: 'Operating on lists: statistics, map & filter; reactors' },
        { week: 7, pairing: 1, topic: 'Loops & variables that change; structured data' },
        { week: 8, topic: 'Conditional data; self-referential data; lists by the recipe' },
        { week: 9, label: 'Spring Break', topic: 'No classes' },
        { week: 10, label: 'Week 9', topic: 'Quiz 2; polymorphism; trees' },
        { week: 11, label: 'Week 10', pairing: 2, topic: 'More trees; designing abstractions; abstractions from templates' },
        { week: 12, label: 'Week 11', pairing: 2, topic: 'Testing with variables; scope; mutable data' },
        { week: 13, label: 'Week 12', pairing: 2, topic: 'Quiz 3; aliasing & the heap; accumulators in recursion' },
        { week: 14, label: 'Week 13', pairing: 3, topic: 'Accumulators on trees; generative recursion; sorting' },
        { week: 15, label: 'Week 14', pairing: 3, topic: 'Catch up, bonus content, etc. Depends on section / instructor.' },
        { week: 16, label: 'Week 15', topic: 'Finals Period' },
    ],
    lectures: [
        { number: 1, date: '2027-01-13' },
        { number: 2, date: '2027-01-14' },
        { number: 3, date: '2027-01-20' },
        { number: 4, date: '2027-01-21' },
        { number: 5, date: '2027-01-25' },
        { number: 6, date: '2027-01-27' },
        { number: 7, date: '2027-01-28' },
        { number: 8, date: '2027-02-03' },
        { number: 9, date: '2027-02-04' },
        { number: 10, date: '2027-02-08' },
        { number: 11, date: '2027-02-10' },
        { number: 12, date: '2027-02-11' },
        { number: 13, date: '2027-02-17' },
        { number: 14, date: '2027-02-18' },
        { number: 15, date: '2027-02-22' },
        { number: 16, date: '2027-02-24' },
        { number: 17, date: '2027-02-25' },
        { number: 18, date: '2027-03-01' },
        { number: 19, date: '2027-03-03' },
        { number: 20, date: '2027-03-04' },
        { number: 21, date: '2027-03-17' },
        { number: 22, date: '2027-03-18' },
        { number: 23, date: '2027-03-22' },
        { number: 24, date: '2027-03-24' },
        { number: 25, date: '2027-03-25' },
        { number: 26, date: '2027-03-29' },
        { number: 27, date: '2027-03-31' },
        { number: 28, date: '2027-04-01' },
        { number: 29, date: '2027-04-05' },
        { number: 30, date: '2027-04-08' },
        { number: 31, date: '2027-04-12' },
        { number: 32, date: '2027-04-14' },
        { number: 33, date: '2027-04-15' },
    ],
    quizzes: [
        { label: 'Quiz 1', date: '2027-02-01' },
        { label: 'Quiz 2', date: '2027-03-15' },
        { label: 'Quiz 3', date: '2027-04-07' },
    ],
    possibleLectures: [
        { label: 'Recommendation Systems', href: '/class/XRecommender', date: '2027-04-18' },
        { label: 'λ Calculus', href: '/class/Xλ', date: '2027-04-18' },
        { label: 'Y Combinator', href: '/class/XλY', date: '2027-04-18' },
        { label: 'Future of Programming', href: '/class/XFuture', date: '2027-04-18' },
    ],
    homework: [
        { number: 1, label: 'Lab: Crit on HW 1', dueDate: '2027-02-05' },
        { number: 2, label: 'Lab: Crit on HW 2', dueDate: '2027-02-19' },
        { number: 3, label: 'Lab: Crit on HW 3', dueDate: '2027-03-05' },
        { number: 4, label: 'Lab: Crit on HW 4', dueDate: '2027-03-26' },
        { number: 5, label: 'Lab: Crit on HW 5', dueDate: '2027-04-09' },
        { number: 6, label: 'Lab: Crit on HW 6', dueDate: '2027-04-23' },
    ],
    labs: [
        { label: 'Lab 0: Python Setup', date: '2027-01-15', href: '/lab/0' },
        { label: 'Lab: Intro to Crits', date: '2027-01-22' },
        { label: 'Lab 1: Functions', date: '2027-01-29', href: '/lab/1' },
        { label: 'Lab 2: Tables', date: '2027-02-12', href: '/lab/2' },
        { label: 'Lab 3: Lists', date: '2027-02-26', href: '/lab/3' },
        { label: 'Lab 4: Conditional Data', date: '2027-03-19', href: '/lab/4' },
        { label: 'Lab 5: Trees', date: '2027-04-02', href: '/lab/5' },
        { label: 'Lab 6: Accumulators & Abstraction', date: '2027-04-16', href: '/lab/6' },
    ],
    skills: [
        { number: 0, startDate: '2027-02-01', endDate: '2027-02-18' },
        { number: 1, startDate: '2027-02-01', endDate: '2027-02-18' },
        { number: 2, startDate: '2027-02-01', endDate: '2027-02-18' },
        { number: 3, startDate: '2027-02-01', endDate: '2027-02-18' },
        { number: 4, startDate: '2027-02-01', endDate: '2027-02-18' },
        { number: 5, startDate: '2027-03-15', endDate: '2027-04-01' },
        { number: 6, startDate: '2027-03-15', endDate: '2027-04-01' },
        { number: 7, startDate: '2027-03-15', endDate: '2027-04-01' },
        { number: 8, startDate: '2027-03-15', endDate: '2027-04-01' },
        { number: 9, startDate: '2027-04-07', endDate: '2027-04-23' },
        { number: 10, startDate: '2027-04-07', endDate: '2027-04-23' },
        { number: 11, startDate: '2027-04-07', endDate: '2027-04-23' },
        { number: 12, startDate: '2027-04-07', endDate: '2027-04-23' },
    ],
    holidays: [
        { label: 'MLK Day', startDate: '2027-01-18' },
        { label: 'Presidents Day', startDate: '2027-02-15' },
        { label: 'Spring Break', startDate: '2027-03-08', endDate: '2027-03-12' },
        { label: "Patriots' Day", startDate: '2027-04-19' },
        { label: 'Possible lectures this week:', kind: 'note', startDate: '2027-04-18' },
        { label: "A lecture from Sunday's list, or something else", kind: 'note', startDate: '2027-04-21' },
        { label: "A lecture from Sunday's list, or something else", kind: 'note', startDate: '2027-04-22' },
    ],
    officeHours: [
        { kind: 'weekly', weekdays: ['mon', 'tue', 'wed', 'thu', 'fri'], startDate: '2027-01-13', endDate: '2027-04-23' },
    ],
}
