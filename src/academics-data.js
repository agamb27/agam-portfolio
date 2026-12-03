// Add or edit terms/courses here. Each course can include:
//   link:  official course-description URL (shown as "Course description" in the drawer)
//   notes: path to a self-authored PDF in public/notes/ (e.g. "/notes/mte301.pdf")
// Leave `notes` as null until that course's textbook PDF is uploaded.
// Exactly one term should have `current: true` — that's the one that
// opens by default in the accordion.

const base = 'https://www.torontomu.ca/content/ryerson/calendar/2026-2027/courses';

export const terms = [
  {
    id: 'fall-2024',
    label: 'Fall 2024',
    courses: [
      { code: 'CEN100', name: 'Introduction to Engineering', link: `${base}/common-engineering/CEN/100.html`, notes: null },
      { code: 'CHY102', name: 'General Chemistry', link: `${base}/chemistry/CHY/102.html`, notes: '/notes/chy102.pdf' },
      { code: 'MTH140', name: 'Calculus I', link: `${base}/mathematics/MTH/140.html`, notes: '/notes/mth140.pdf' },
      { code: 'MTH141', name: 'Linear Algebra', link: `${base}/mathematics/MTH/141.html`, notes: '/notes/mth141.pdf' },
      { code: 'PCS211', name: 'Physics: Mechanics', link: `${base}/physics/PCS/211.html`, notes: '/notes/pcs211.pdf' },
    ],
  },
  {
    id: 'winter-2025',
    label: 'Winter 2025',
    courses: [
      { code: 'CPS188', name: 'Computer Programming Fundamentals', link: `${base}/computer-science/CPS/188.html`, notes: null },
      { code: 'ECN801', name: 'Principles of Engineering Economics', link: `${base}/economics/ECN/801.html`, notes: null },
      { code: 'MEC222', name: 'Engineering Graphical Communication', link: `${base}/mechanical-engineering/MEC/222.html`, notes: '/notes/mec222.pdf' },
      { code: 'MTH240', name: 'Calculus II', link: `${base}/mathematics/MTH/240.html`, notes: null },
      { code: 'MTL200', name: 'Materials Science Fundamentals', link: `${base}/mechanical-engineering/MTL/200.html`, notes: null },
      { code: 'PCS125', name: 'Physics: Waves and Fields', link: `${base}/physics/PCS/125.html`, notes: '/notes/pcs125.pdf' },
    ],
  },
  {
    id: 'fall-2025',
    label: 'Fall 2025',
    courses: [
      { code: 'CMN432', name: 'Communication in the Engineering Professions', link: `${base}/communication/CMN/432.html`, notes: null },
      { code: 'MEC323', name: 'Statics and Mechanics of Materials', link: `${base}/mechanical-engineering/MEC/323.html`, notes: null },
      { code: 'MEC325', name: 'Introduction to Engineering Design', link: `${base}/mechanical-engineering/MEC/325.html`, notes: null },
      { code: 'MTE301', name: 'Programming for Mechatronics Engineering', link: `${base}/mechatronics/MTE/301.html`, notes: null },
      { code: 'MTH425', name: 'Differential Equations and Vector Calculus', link: `${base}/mathematics/MTH/425.html`, notes: null },
    ],
  },
  {
    id: 'winter-2026',
    label: 'Winter 2026',
    courses: [
      { code: 'MEC311', name: 'Dynamics', link: `${base}/mechanical-engineering/MEC/311.html`, notes: null },
      { code: 'MEC322', name: 'Manufacturing Fundamentals', link: `${base}/mechanical-engineering/MEC/322.html`, notes: null },
      { code: 'MTE401', name: 'Analysis of Electric Circuits', link: `${base}/mechatronics/MTE/401.html`, notes: null },
      { code: 'MTH410', name: 'Statistics', link: `${base}/mathematics/MTH/410.html`, notes: null },
    ],
  },
  {
    id: 'fall-2026',
    label: 'Fall 2026',
    current: true,
    courses: [
      { code: 'EES612', name: 'Electric Machines and Actuators', link: `${base}/electrical-engineering/EES/612.html`, notes: null },
      { code: 'MTE501', name: 'Signals and Systems for Mechatronics Engineering', link: `${base}/mechatronics/MTE/501.html`, notes: null },
      { code: 'MTH510', name: 'Numerical Analysis', link: `${base}/mathematics/MTH/510.html`, notes: null },
      { code: 'MEC511', name: 'Thermodynamics and Fluids', link: `${base}/mechanical-engineering/MEC/511.html`, notes: null },
    ],
  },
  {
    id: 'electives',
    label: 'Electives & Liberals',
    courses: [
      { code: 'CECN210', name: 'Understanding Economics', link: null, notes: null },
      { code: 'CSOC202', name: 'Popular Culture', link: null, notes: null },
      { code: 'HST701', name: 'Scientific Technology and Modern Society', link: null, notes: null },
    ],
  },
];
