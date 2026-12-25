import {
  Calculator, FileText, Info, LayoutDashboard, MessageSquare, Headset,
  BarChart, ClipboardCheck, Users, CalendarDays, BookOpen,
  Video, GraduationCap, Globe, FileCheck, Library,
  MessageCircle, Briefcase, ShieldAlert, Award,
} from 'lucide-react';

/*
 * Single source of truth for the whole directory.
 * Home renders it section-by-section; the command palette flattens it.
 * `path` = internal route, `url` = external link.
 */

export const sections = [
  {
    id: 'portals',
    title: 'Essential Portals',
    blurb: 'The official doors into the degree.',
    items: [
      { name: 'NPTEL Courses', description: 'Jan–Apr 2027 enrolment: SWAYAM course lists, joining steps, fees and credit transfer rules.', icon: Award, path: '/nptel' },
      { name: 'Official BS Website', description: "The degree program's official home portal and announcements.", icon: Globe, url: 'https://study.iitm.ac.in/ds/' },
      { name: 'IITM Dashboard', description: 'Official student dashboard for courses and grades.', icon: LayoutDashboard, url: 'https://app.onlinedegree.iitm.ac.in/' },
      { name: 'IITM Discourse', description: 'Community forum for queries, doubts, and student discussions.', icon: MessageSquare, url: 'https://discourse.onlinedegree.iitm.ac.in/' },
      { name: 'Support Portal', description: 'Raise tickets for academic, accounts, or official complaints.', icon: Headset, url: 'https://study-supportdesk.freshdesk.com/support/login' },
      { name: 'Score Checker', description: 'Check current term scores, eligibility, and qualifier results.', icon: ClipboardCheck, url: 'https://study.iitm.ac.in/score-checker' },
      { name: 'Data Studio', description: 'Academic performance analytics and class reports.', icon: BarChart, url: 'https://datastudio.google.com/s/k3kRC9kDo54' },
      { name: 'OPPE Exam Portal', description: 'Scheduled online exam links and portal for OPPE exams.', icon: FileCheck, url: 'https://study.iitm.ac.in/ds/exam.html' },
      { name: 'Student Activities', description: 'Central platform by SEC for event notifications.', icon: Users, url: 'https://iitmbs.org/' },
      { name: 'Course Planner', description: 'Plan your courses and academic schedule for upcoming terms.', icon: CalendarDays, url: 'https://course-planner-140256174016.asia-south1.run.app/dashboard' },
    ],
  },
  {
    id: 'tools',
    title: 'Hub Tools',
    blurb: 'Built here — grade math, planning, study.',
    items: [
      { name: 'Study Room', description: 'Join a virtual co-working space to study with other IITM BS students via video call.', icon: Video, path: '/study-room' },
      { name: 'Academic Calendar', description: 'View the detailed schedule for the current term and future plans.', icon: CalendarDays, path: '/calendar' },
      { name: 'Grade Predictor', description: 'Estimate your final grades based on current assignments and quiz scores.', icon: Calculator, path: '/grade-predictor' },
      { name: 'CGPA Calculator', description: 'Calculate your cumulative grade point average across every level.', icon: GraduationCap, path: '/cgpa-calculator' },
      { name: 'Important Documents', description: 'Quick access to student handbooks, calendars, and grading schemes.', icon: FileText, path: '/documents' },
      { name: 'About Platform', description: 'Learn more about this platform and how you can contribute.', icon: Info, path: '/about' },
      { name: 'Grading Scheme', description: 'The official grading scheme and policies.', icon: FileText, url: 'https://docs.google.com/document/d/e/2PACX-1vT_FeqnTq0Br4sUaN7OYAmj1B9MwjchyTEed1Bh5FkZvi5NyIMeAvvkuttostVsJBPjZcs3SjjEfiho/pub' },
      { name: 'Student Handbook', description: 'The comprehensive student handbook for rules and guidelines.', icon: BookOpen, url: 'https://docs.google.com/document/u/1/d/e/2PACX-1vRxGnnDCVAO3KX2CGtMIcJQuDrAasVk2JHbDxkjsGrTP5ShhZK8N6ZSPX89lexKx86QPAUswSzGLsOA/pub?urp=gmail_link#h.r8u12s2fi3t' },
      { name: 'Course Booklet', description: 'Data Science Course Booklet with detailed syllabus.', icon: BookOpen, url: 'https://drive.google.com/file/d/1BJSLtuYTZPOSP-cuoX9BEAopOKqpDevs/view' },
      { name: 'Council Contacts', description: 'Contact details of UHC and LHC members including RCs and Secretaries.', icon: Users, url: 'https://docs.google.com/document/d/e/2PACX-1vS1RwDJciGRW72T_4Rgu1kmUrMMliOkjml8raWPJ2cSTj2qRmWQCvhrXfUBMajsgy-KrpIvKS_bph4H/pub' },
    ],
  },
  {
    id: 'resources',
    title: 'Resources & Notes',
    blurb: 'Community-kept notes, books, and link libraries.',
    items: [
      { name: 'Degree Notes', description: 'Software Engineering, Software Testing, Deep Learning and SPG notes in English and Hinglish, with solved PYQs and quick revision.', icon: BookOpen, url: 'https://iitmdegreenotes.github.io/' },
      { name: 'Learn FastAPI', description: '24 beginner lessons in English and Hinglish, with examples, exercises and mini projects.', icon: BookOpen, url: '/learn/fastapi.html' },
      { name: 'AceGrade by OG Leaders', description: 'Your companion in BS Degree. For Foundation and Diploma.', icon: BookOpen, url: 'https://www.acegrade.in/notes' },
      { name: 'Maurya Hub', description: 'General resources for IITM BS Degree. Diploma and Degree.', icon: FileText, url: 'https://mauryahub.onrender.com/resources' },
      { name: 'Courses by Maurya Hub', description: 'Courses taught by legends of the BS degree.', icon: Users, url: 'https://mauryahub.onrender.com/dashboard' },
      { name: "IITM BS Students' Corner", description: 'Community-driven notes and study materials for most courses.', icon: BookOpen, url: 'https://www.iitmbsdegree.in/' },
      { name: 'ML Study Hub (DegreeDost)', description: 'Topic-wise notes, cheat sheets, and summaries for degree courses.', icon: FileText, url: 'https://degreedost.com/' },
      { name: 'Student Link Library', description: 'Comprehensive community-kept master list of links on Discourse.', icon: Library, url: 'https://discourse.onlinedegree.iitm.ac.in/t/links-to-almost-all-resources-at-one-place/88809' },
      { name: 'Recommended Books', description: 'Books and reference texts suggested across courses in one place.', icon: BookOpen, url: 'https://bsc-iitm.github.io/books/' },
      { name: 'LITEPODS', description: 'Comprehensive directory of links to everything in the BS programme.', icon: Library, url: 'https://bsc-iitm.github.io/litepods/' },
      { name: 'Course Syllabus', description: 'Official week-wise syllabus and roadmaps for every course.', icon: FileText, url: 'https://docs.google.com/document/u/1/d/e/2PACX-1vSWW4TMd2ujKYOeSay5iCIyTGLtJgM1KWC-Ernu_JdhugLtB0dXV9i966Z-ZaPZ9qAAI1_QtWa3o3br/pub#h.64f8davxbp1d' },
      { name: 'Course Resources by Level', description: 'Playlists, slides, and references for Foundation, Diploma, and Degree.', icon: BookOpen, url: 'https://discourse.onlinedegree.iitm.ac.in/t/foundation-level-resource/154274' },
      { name: 'Pratham Bhalla on Medium', description: 'Foundation level notes, walkthroughs, and past paper solutions.', icon: FileText, url: 'https://medium.com/@prathambhalla7' },
      { name: 'Course WhatsApp Groups', description: 'Student-run WhatsApp groups directory for every course.', icon: MessageCircle, url: 'https://sites.google.com/student.onlinedegree.iitm.ac.in/iitmbs-community' },
      { name: 'Course Calendars', description: 'Import official course calendars directly into Google Calendar.', icon: CalendarDays, url: 'https://discourse.onlinedegree.iitm.ac.in/t/course-tip-stay-on-top-of-your-term-with-calendar/44947' },
    ],
  },
  {
    id: 'pyqs',
    title: 'PYQs & Mock Tests',
    blurb: 'Past papers and practice before every exam.',
    items: [
      { name: 'Software Testing Quiz 2 PYQs', description: 'Interactive ST Quiz 2 practice: 4 past papers with instant feedback and full solutions.', icon: ClipboardCheck, url: '/exams/st-quiz2.html' },
      { name: 'Strategies for Professional Growth Quiz 2 PYQs', description: 'Interactive SPG Quiz 2 practice: MCQs with instant feedback, plus subjective questions with model answers.', icon: ClipboardCheck, url: '/exams/spg-quiz2.html' },
      { name: 'Software Engineering Quiz 2 PYQs', description: 'Interactive SE Quiz 2 practice: 4 past papers with instant feedback, topic filters and an explanation for every option.', icon: ClipboardCheck, url: '/exams/se-pyq.html' },
      { name: 'Deep Learning Quiz 2 PYQs', description: 'Interactive DL Quiz 2 practice: MCQs and numericals from 4 past papers, with step-by-step solutions and exam shortcuts.', icon: ClipboardCheck, url: '/exams/dl-quiz2.html' },
      { name: 'MauryaHub PYQ Platform', description: 'Collection of previous year questions and practice materials.', icon: FileText, url: 'https://mauryahub.in/' },
      { name: 'IITM Code Vistara', description: 'IITM PYQ practice for IIT Madras BS.', icon: FileText, url: 'https://iitmcodevistara.com/' },
      { name: 'QuizPractice Space', description: 'Recommended for all your quiz practice.', icon: ClipboardCheck, url: 'https://quizpractice.space/' },
      { name: 'Quiz Space', description: 'Past quiz, end term, and OPPE practice papers.', icon: ClipboardCheck, url: 'https://quizspacee.com/' },
      { name: 'OPPE Practice', description: 'Practice platform for OPPE.', icon: ClipboardCheck, url: 'https://oppe.rangalabs.cloud' },
      { name: 'Custodia', description: 'Interactive OPPE practice environment with instant grading.', icon: ClipboardCheck, url: 'https://custodia-beta.vercel.app/' },
      { name: 'Degree Question Paper Repository', description: 'Past quiz and end term papers from Sep 2022, kept by IITM BS students.', icon: FileText, url: 'https://docs.google.com/spreadsheets/d/1ndm0pg3620crYW1yyUigW6NPE5cvHLk65IvHErEv7f4/edit?gid=1189182592#gid=1189182592' },
      { name: 'Fetch PYQs', description: 'Find past papers on file across terms or upload missing papers.', icon: BookOpen, url: 'https://script.google.com/a/macros/ds.study.iitm.ac.in/s/AKfycbzs7K5NYNosmnKhjI4nZMbS3_ZWLd0b6ZFIk5wZTNwxF9mBndt5cIZuCK9JG0i2ldA/exec' },
      { name: 'Discourse Papers Repository', description: 'Community initiative on Discourse to discover and share past papers.', icon: FileText, url: 'https://discourse.onlinedegree.iitm.ac.in/t/question-paper-repository-we-need-your-help/202463' },
    ],
  },
  {
    id: 'careers',
    title: 'Careers & Higher Studies',
    blurb: 'Placements, GATE, apprenticeships, and the MS path.',
    items: [
      { name: 'Placements Portal', description: 'Official portal for IITM BS campus placements and internships.', icon: Briefcase, url: 'https://placements.study.iitm.ac.in/' },
      { name: 'Placement Policy', description: 'Official placement rules, eligibility criteria, and guidelines.', icon: FileText, url: 'https://docs.google.com/document/d/e/2PACX-1vRGX3FY8zu6F1QxjwBQjdFrb9DvxXWedfv1PHHAhgyXqkZ9D-EbGB4VuNSSv_NHpA/pub' },
      { name: 'Placement Student Guide', description: 'Comprehensive guide to landing internships and placements.', icon: BookOpen, url: 'https://docs.google.com/document/u/6/d/e/2PACX-1vRDVdDmrDy4To6HUQfpvDOP90wtl_7oD1tLf9HYaKE-plZ7K8-il-ribk51WaI1sWXGTlUvs3IjV150/pub' },
      { name: 'Activity Points System', description: 'Guidelines on earning mandatory activity points for placement support.', icon: ClipboardCheck, url: 'https://docs.google.com/document/d/1wzhKEFjsz4m9b7Slhgfc-vDz4GszH3RplDxJpJ37Kqg' },
      { name: 'Official Resume Templates', description: 'Placement cell verified standard resume templates.', icon: FileText, url: 'https://drive.google.com/drive/folders/1DOYyu4qJJM8OXR2pOv9WuXMVjYAkoHid?usp=drive_link' },
      { name: 'Fake Internship Advisory', description: 'Official Discourse warning against fraudulent internship providers.', icon: ShieldAlert, url: 'https://discourse.onlinedegree.iitm.ac.in/t/beware-of-fake-internship-providers/161512' },
      { name: 'GATE DA Question Bank', description: 'Practice questions for GATE Data Science & AI by IITM BS instructors.', icon: GraduationCap, url: 'https://iitmbsc-student-projects.github.io/gate-da' },
      { name: 'GATE 2027 Portal', description: 'Official GATE 2027 entrance exam website hosted by IIT Madras.', icon: Globe, url: 'https://gate2027.iitm.ac.in/' },
      { name: 'Apprenticeship Programme', description: 'Earn up to 12 degree credits through recognized industry work.', icon: Briefcase, url: 'https://docs.google.com/document/u/1/d/e/2PACX-1vQ_ZCTw1_PzVDBJ7u-wX18KUgl-IK1POIYRvyjAYsj_A-tS99K7ARRuNVKk0tp34B1woqclNxvY_0Lc/pub' },
      { name: 'MTech Upgrade Guidelines', description: 'Guidelines to upgrade into MTech or exit with a PG Diploma.', icon: GraduationCap, url: 'https://docs.google.com/document/u/1/d/e/2PACX-1vRrtiiHlurfHtFnJnDwtNZ0NHAci8PQ7pHsiX3V3SZKmbSmALDk4whCO5La6efs4MSmBLVTH2ZfGJNL/pub' },
    ],
  },
  {
    id: 'channels',
    title: 'Channels to Subscribe',
    blurb: 'Creators who teach the degree on YouTube.',
    items: [
      { name: 'Ashish Maurya', description: 'Helpful content and guides for the IITM BS Degree.', icon: Video, url: 'https://www.youtube.com/@ashishmaurya7157' },
      { name: 'Code Synth', description: 'Coding tutorials, project walkthroughs, and course help.', icon: Video, url: 'https://www.youtube.com/@Code_Synth' },
      { name: 'Degree Revision by Lalit Kumar', description: 'Concept walkthroughs and degree-level revision sessions.', icon: Video, url: 'https://www.youtube.com/channel/UCw8-ZEkw9gVXEBw5P96kDjw' },
      { name: 'BS Course Lecture Playlists', description: 'Directory of all course playlists and YouTube channels on Discourse.', icon: Video, url: 'https://discourse.onlinedegree.iitm.ac.in/t/iitm-bs-course-playlist-youtube/101319' },
      { name: 'Parampreet Singh', description: 'Tips, strategies, and insights on managing the degree.', icon: Video, url: 'https://www.youtube.com/@Param3021' },
      { name: 'MyCampus', description: 'Updates and resources relevant to the BS degree community.', icon: Video, url: 'https://www.youtube.com/@Myowncampus' },
      { name: 'Devloper Harsh', description: 'Technical guidance, programming concepts, and more.', icon: Video, url: 'https://www.youtube.com/@devloper_hs' },
    ],
  },
];

/* Flat, search-ready list with a stable id + section tag on every item. */
export const allLinks = sections.flatMap((section) =>
  section.items.map((item, i) => ({
    ...item,
    id: `${section.id}-${i}`,
    sectionId: section.id,
    sectionTitle: section.title,
    isExternal: !!item.url,
  }))
);

export const linkCount = allLinks.length;
export const toolCount = allLinks.filter((l) => l.path).length;
