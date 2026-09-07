// Add or edit terms/courses here. `notes` should point to a PDF placed in
// public/notes/ (e.g. "/notes/mte202.pdf") — see README for details.
// Leave `notes` as null if you haven't uploaded that course's notes yet.

export const terms = [
  {
    id: 'fall-2025',
    label: 'Fall 2025',
    courses: [
      { code: 'MTE202', name: 'Mechatronics Design I', notes: null },
      { code: 'MTH240', name: 'Differential Equations', notes: null },
      { code: 'PCS211', name: 'Physics for Mechatronics', notes: null },
    ],
  },
  {
    id: 'winter-2026',
    label: 'Winter 2026',
    courses: [
      { code: 'MTE271', name: 'Digital Systems', notes: null },
      { code: 'MTE281', name: 'Circuits & Signals', notes: null },
      { code: 'MTH314', name: 'Linear Algebra', notes: null },
    ],
  },
  {
    id: 'fall-2026',
    label: 'Fall 2026',
    courses: [
      { code: 'MTE320', name: 'Control Systems', notes: null },
      { code: 'MTE330', name: 'Mechanical Design II', notes: null },
      { code: 'MTE350', name: 'Embedded Systems', notes: null },
    ],
  },
];
