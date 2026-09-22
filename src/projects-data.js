// Real projects. Each entry can optionally include:
//   banner: '/projects/<id>/xxx.jpg'   — used as the card + modal image
//   video:  '/projects/<id>/xxx.mp4'   — embedded player in the modal
//   links:  [{ label, href }]          — buttons in the modal (reports, code, etc.)
// Drop new asset files into public/projects/<id>/ and reference them here —
// see README for the full walkthrough.

export const projects = {
  'rubber-band-car': {
    title: 'Rubber-Band Powered Self-Parking Car',
    status: 'Complete',
    stack: ['SolidWorks', 'Laser Cutting', 'Mechanical Design', 'Gear Trains'],
    summary: 'A wind-up, elastic-powered car built to knock over Jenga blocks and coast to a stop in a marked zone — machined from a single sheet of acrylic for MEC322 (Manufacturing Fundamentals).',
    problem: 'The brief: build a self-parking vehicle powered only by a wound rubber band, able to knock over a row of Jenga blocks and stop inside a marked zone — using just one sheet of acrylic plus rubber bands, string, and dowel.',
    approach: 'Compared a direct-drive design, a large-wheel design, and a geared design in a weighted decision matrix scoring torque output, speed control, stability, manufacturability, and reliability. The single-stage gear train won by trading rotational speed for more torque. Modeled the chassis and gear train in SolidWorks, laser-cut it from acrylic, and worked through the force, torque, and energy calculations (Hooke\'s law for the rubber band, gear ratio for torque multiplication) before building it.',
    result: 'The final design produced roughly 0.116 N·m of output torque and 3.05 N of driving force at the wheel — enough to reliably knock over the Jenga blocks while staying controllable. Later added a sweeping acrylic arm to widen the car\'s obstacle-contact range for competition day.',
    banner: '/projects/rubber-band-car/banner.jpg',
    links: [
      { label: 'My Individual Report (PDF)', href: '/projects/rubber-band-car/individual-report.pdf' },
      { label: 'Team Final Report (PDF)', href: '/projects/rubber-band-car/team-report.pdf' },
    ],
  },

  'mte301-warehouse': {
    title: 'Automated Warehouse Sorting System',
    status: 'Complete',
    stack: ['C++', 'SFML', 'OOP', 'Algorithm Design'],
    summary: 'A C++/SFML simulation of an automated conveyor that sorts packages into five bins using a strict priority hierarchy, built for MTE301 (Programming for Mechatronics Engineering).',
    problem: 'Real warehouses need to sort packages fast and consistently by weight, size, fragility, and shipping priority — manual sorting doesn\'t scale. The assignment was to simulate that decision-making, and the physical sort, visually.',
    approach: 'Built Package, Bin, and SortingSystem classes in C++ around a strict priority hierarchy (Fragile > Expedited > Heavy > Large > Standard) so every package gets one unambiguous bin. Used SFML to animate packages moving along a conveyor and dropping into colour-coded bins, with a live statistics panel and CSV export of every result. Built with a partner, Eavin Masilamany.',
    result: 'Reached 100% sorting accuracy across all test cases, including deliberately conflicting attributes (e.g. heavy + fragile). Held a steady 60 FPS after fixing a rendering bug that kept redrawing already-processed packages.',
    banner: '/projects/mte301-warehouse/banner.jpg',
    video: '/projects/mte301-warehouse/demo.mp4',
    links: [{ label: 'Full Report (PDF)', href: '/projects/mte301-warehouse/report.pdf' }],
  },

  'robotic-hand': {
    title: 'Real-Time Vision-Based Robotic Hand Teleoperation',
    status: 'In progress',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Arduino', 'C/C++', 'PCA9685'],
    summary: 'A 5-DOF robotic hand that mirrors your real hand\'s finger movements in real time through a webcam — no glove or flex sensors required.',
    problem: 'Personal project: control a multi-servo robotic hand naturally, without wearing any sensor glove or flex-sensor rig on the operator\'s hand.',
    approach: 'Built a Python hand-tracking pipeline with OpenCV and MediaPipe that computes per-finger curl values from webcam hand landmarks in real time, then streams them over serial to an Arduino UNO. The firmware applies per-finger calibration and safety limits and drives 5 servos through a PCA9685 I2C PWM controller. Added moving-average/exponential filtering to smooth out tracking jitter and clamp commands to each finger\'s calibrated range.',
    result: 'Currently finishing calibration and mechanical assembly — photos and a demo video are coming soon.',
  },

  'coding-project': {
    title: 'Coding Project',
    status: 'Planned',
    stack: [],
    summary: 'Details coming soon — a small full-stack build to round out the software side of this portfolio.',
    problem: 'Not started yet — check back soon.',
    approach: '—',
    result: '—',
  },
};
