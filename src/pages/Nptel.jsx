import { Award, ExternalLink, AlertTriangle } from 'lucide-react';
import PageHeader from '../components/PageHeader';

/*
 * Plain-language version of the NPTEL enrolment announcement dated
 * 22 December 2026 (Jan–Apr 2027 semester) and Student Handbook section 9.1
 * (credit transfer). Update this page each term.
 */

const SHEET =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vSJXV0JECyoQvgWvBlVxO13G0KRm5a1qNCRBa7rAw8GDY4e0cfm1KiVCwIgs_ed80ObtzQ1rfx_JWIR/pubhtml';

const keyFacts = [
  { value: '4', label: 'credits you can bring in at BSc level' },
  { value: '4', label: 'credits you can bring in at BS level (HS/MG)' },
  { value: '₹1000', label: 'exam fee per course, paid to NPTEL' },
  { value: '₹1000', label: 'transfer fee per credit, paid to IITM BS' },
];

const courseLists = [
  {
    level: 'BSc level',
    title: 'Department / Free electives',
    text: 'Courses you can credit at the BSc level.',
    url: `${SHEET}?gid=399341609&single=true`,
  },
  {
    level: 'BS level',
    title: 'HS / MG courses',
    text: 'At most 4 credits in the HM category, from NPTEL or from courses within the programme.',
    url: `${SHEET}?gid=1418834182&single=true`,
  },
];

const formValues = [
  ['Email', 'Your student email (@ds.study.iitm.ac.in)'],
  ['Profession', 'Student'],
  ['Part of a SWAYAM Local Chapter?', 'Yes. Without this your participation cannot be tracked'],
  ['State', 'Tamil Nadu, even if you live elsewhere. You can pick a different exam city later'],
  ['College Name', 'IITM BSc Degree Program, Chennai, TAMIL NADU'],
];

const steps = [
  ['Join the course', 'Free. Use the enrolment link in the course list.'],
  ['Study and submit assignments', 'Free. Watch the videos and submit every assignment on time.'],
  ['Register for the exam', 'Use your @ds.study.iitm.ac.in email. ₹1000 per course, paid on the NPTEL exam fee portal. Joining a course does not register you for its exam.'],
  ['Download your hall ticket', 'The link is shared 2 weeks before the exam date.'],
  ['Write the exam in person', 'At an exam centre.'],
  ['Get your certificate', 'You need to pass by NPTEL’s criteria, shown on each course page after you log in.'],
  ['Add the credits at course registration', 'At BSc or BS level, course registration gives you the option to add your NPTEL credits to the degree. Do this yourself; do not wait for IITM to contact you. The transfer fee is below.'],
];

// [course length, credits, NPTEL exam fee, IITM transfer fee, total]
const fees = [
  ['4 weeks', 1, '₹1000', '₹1000', '₹2000'],
  ['8 weeks', 2, '₹1000', '₹2000', '₹3000'],
  ['12 weeks', 3, '₹1000', '₹3000', '₹4000'],
];

const helpLinks = [
  {
    label: 'Credit transfer rules (Student Handbook)',
    url: 'https://docs.google.com/document/d/e/2PACX-1vRxGnnDCVAO3KX2CGtMIcJQuDrAasVk2JHbDxkjsGrTP5ShhZK8N6ZSPX89lexKx86QPAUswSzGLsOA/pub#h.x92fd0h9amj4',
  },
  {
    label: 'HS / MG courses for BS level (Student Handbook, Table 3)',
    url: 'https://docs.google.com/document/d/e/2PACX-1vRxGnnDCVAO3KX2CGtMIcJQuDrAasVk2JHbDxkjsGrTP5ShhZK8N6ZSPX89lexKx86QPAUswSzGLsOA/pub#h.vy049mks8w3m',
  },
  {
    label: 'How to join an NPTEL course (slides, sign in with your student email)',
    url: 'https://docs.google.com/presentation/d/e/2PACX-1vRarcMoDNpxi2iQkHu_cwiGf9ENY4YkI1ltmmjMnvGQv_N7B6nZL6_2IGpsqGKHhB8Oxq9zB0rUa0He/pub?start=false&loop=false&delayms=3000',
  },
  {
    label: 'How does an NPTEL course work? (videos)',
    url: 'https://www.youtube.com/playlist?list=PLyqSpQzTE6M_mqtYfXxC6cw6BM8fyzRfK',
  },
  { label: 'NPTEL FAQ', url: 'https://nptel.ac.in/faq' },
];

const External = ({ href, className, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const Heading = ({ children }) => (
  <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-foreground mb-4">
    {children}
  </h2>
);

const inlineLink = 'font-semibold text-primary underline underline-offset-4';

const Nptel = () => (
  <div className="max-w-[900px] mx-auto px-4 py-16 sm:px-6 lg:px-8 min-h-screen relative z-10">
    <PageHeader
      icon={Award}
      title="NPTEL Courses"
      highlight="Jan–Apr 2027"
      description="Earn credits towards your IITM BS degree through SWAYAM NPTEL courses. Enrolment is for the January to April 2027 semester."
    />

    <div className="space-y-14">
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {keyFacts.map((fact) => (
          <div key={fact.label} className="glass p-4 flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm text-muted leading-snug">{fact.label}</dt>
            <dd className="font-display font-extrabold text-3xl text-primary">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <Heading>1. Pick a course from the approved list</Heading>
        <div className="grid sm:grid-cols-2 gap-3.5">
          {courseLists.map((list) => (
            <External key={list.level} href={list.url} className="hub-card group p-5 flex flex-col">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">{list.level}</span>
              <span className="mt-1.5 font-display font-bold text-lg text-foreground">{list.title}</span>
              <span className="mt-1 text-sm text-muted leading-relaxed flex-grow">{list.text}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Open course list <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </External>
          ))}
        </div>
        <ul className="mt-5 space-y-2 list-disc pl-5 text-foreground/80 leading-relaxed">
          <li>In the sheet, choose courses marked <strong>Yes</strong> under “Available for Jan-Apr 2027”.</li>
          <li>Only <strong>SWAYAM Certification</strong> courses are eligible for credit transfer.</li>
          <li>A course counts only once. You cannot count the same NPTEL course both here and for another academic programme at your college.</li>
          <li>The lists are revised from time to time, so check them again before you join.</li>
        </ul>
      </section>

      <section>
        <Heading>2. Fill the joining form exactly like this</Heading>
        <p className="flex items-start gap-2.5 mb-4 p-4 rounded-xl border border-primary/30 bg-primary/10 text-sm text-foreground leading-relaxed">
          <AlertTriangle className="w-5 h-5 shrink-0 text-primary" />
          These are mandatory. Use the same student email for learning content, exam registration and everything else.
        </p>
        <dl className="glass divide-y divide-border">
          {formValues.map(([field, value]) => (
            <div key={field} className="p-4 grid sm:grid-cols-[14rem_1fr] gap-1 sm:gap-4">
              <dt className="text-sm text-muted">{field}</dt>
              <dd className="font-semibold text-foreground break-words">{value}</dd>
            </div>
          ))}
        </dl>
        <figure className="mt-5">
          {/* White backing in both themes: the screenshot itself is white. */}
          <External href="/nptel-joining-form.png" className="block rounded-[14px] border border-border bg-white p-3 sm:p-5">
            <img
              src="/nptel-joining-form.png"
              alt="NPTEL joining form filled in: Part of a SWAYAM local chapter is Yes, State is Tamil Nadu, College/School Name is IITM BSc Degree Program, Chennai, TAMIL NADU."
              width="1075"
              height="537"
              loading="lazy"
              className="w-full h-auto"
            />
          </External>
          <figcaption className="mt-2 text-sm text-muted">
            How these three fields look on the form. Tap the picture to see it full size.
          </figcaption>
        </figure>
      </section>

      <section>
        <Heading>3. From joining to credit</Heading>
        <ol className="space-y-3">
          {steps.map(([title, text], index) => (
            <li key={title} className="flex gap-4">
              <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-border bg-surface font-mono text-sm font-bold text-primary">
                {index + 1}
              </span>
              <div className="pt-1">
                <p className="font-semibold text-foreground">{title}</p>
                <p className="text-sm text-muted leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <Heading>4. Transfer the credit to your degree</Heading>
        <p className="mb-4 text-foreground/80 leading-relaxed">
          Passing the NPTEL exam is not the last cost. Credit transfer has its own fee of <strong>₹1000 per credit</strong>,
          paid to the BS programme.
        </p>
        <div className="glass overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-border text-muted">
                {['Course', 'Credits', 'To NPTEL', 'To IITM', 'Total'].map((head) => (
                  <th key={head} scope="col" className="px-2 py-3 first:pl-3 sm:p-4 font-medium">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {fees.map(([length, credits, exam, transfer, total]) => (
                <tr key={length}>
                  <th scope="row" className="px-2 py-3 first:pl-3 sm:p-4 font-semibold text-foreground whitespace-nowrap">{length}</th>
                  <td className="px-2 py-3 first:pl-3 sm:p-4 text-foreground/80">{credits}</td>
                  <td className="px-2 py-3 first:pl-3 sm:p-4 text-foreground/80">{exam}</td>
                  <td className="px-2 py-3 first:pl-3 sm:p-4 text-foreground/80">{transfer}</td>
                  <td className="px-2 py-3 first:pl-3 sm:p-4 font-bold text-primary">{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-5 space-y-2 list-disc pl-5 text-foreground/80 leading-relaxed">
          <li>The course is added as <strong>Pass/Fail</strong>. It counts towards your credits, has no letter grade and does <strong>not</strong> affect your CGPA.</li>
          <li>A course can be transferred only once and to only one programme. You must give an undertaking that you are submitting it only to the IITM BS Degree programme.</li>
          <li>You can do NPTEL courses any time after joining the Foundation level (with your official IITM email) and add the credits during course registration at BSc or BS level.</li>
          <li>If a term has only a credit transfer for you, you still need to pay the RKA fee.</li>
        </ul>
        <h3 className="mt-6 mb-3 font-display font-bold text-lg text-foreground">When you can claim it</h3>
        <dl className="glass divide-y divide-border">
          {[['January', 'September'], ['July', 'January']].map(([done, claim]) => (
            <div key={done} className="p-4 flex flex-wrap justify-between gap-x-6 gap-y-1">
              <dt className="text-sm text-muted">NPTEL course done in the {done} term</dt>
              <dd className="font-semibold text-foreground">Transfer in the {claim} term</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">So a course from Jan–Apr 2027 can be transferred in the September 2027 term.</p>
      </section>

      <section>
        <Heading>Important dates</Heading>
        <p className="text-foreground/80 leading-relaxed">
          Open <External href="https://nptel.ac.in/semester" className={inlineLink}>nptel.ac.in/semester</External>,
          click <strong>Semester information</strong> on the left, select the term, then open
          <strong> Timelines &amp; Guidelines</strong> for the dates or <strong>Tentative Course list</strong> for the courses.
        </p>
      </section>

      <section>
        <Heading>Help and links</Heading>
        <ul className="glass divide-y divide-border">
          {helpLinks.map((link) => (
            <li key={link.label}>
              <External href={link.url} className="flex items-center justify-between gap-3 p-4 text-foreground hover:text-primary transition-colors">
                <span className="font-medium">{link.label}</span>
                <ExternalLink className="w-4 h-4 shrink-0 text-muted" />
              </External>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-foreground/80 leading-relaxed">
          Questions? Write to{' '}
          <a href="mailto:support@nptel.iitm.ac.in" className={`${inlineLink} break-all`}>support@nptel.iitm.ac.in</a>.
          The programme is open to learners from all over the world.
        </p>
      </section>

      <p className="text-sm text-muted leading-relaxed border-t border-border pt-5">
        This is an unofficial summary of the announcement dated 22 December 2026 and section 9.1 of the Student
        Handbook, plus student experience of claiming credits. If anything here differs from the official announcement, handbook or course lists, follow the official one.
      </p>
    </div>
  </div>
);

export default Nptel;
