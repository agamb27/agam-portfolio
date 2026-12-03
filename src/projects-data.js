// Real projects, in display order. Each entry can optionally include:
//   banner:  '/projects/<id>/xxx.jpg'   — used as the card + modal image
//   video:   '/projects/<id>/xxx.mp4'   — embedded player in the modal
//   gallery: ['/projects/<id>/a.jpg']   — extra images shown in the modal
//   links:   [{ label, href }]          — buttons in the modal (reports, code, live demo, etc.)
// Drop new asset files into public/projects/<id>/ and reference them here —
// see README for the full walkthrough. Object order here = display order
// on both the homepage's featured cards and the /projects page.

export const projects = {
  'robotic-hand': {
    title: 'Computer Vision Robotic Hand Controller',
    status: 'In progress',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Arduino', 'C/C++', 'PCA9685'],
    summary: 'A 5-DOF robotic hand that mirrors your real hand\'s finger movements in real time through a webcam — no glove or flex sensors required.',
    problem: 'Personal project: control a multi-servo robotic hand naturally, without wearing any sensor glove or flex-sensor rig on the operator\'s hand.',
    approach: 'Built a Python hand-tracking pipeline with OpenCV and MediaPipe that computes per-finger curl values from webcam hand landmarks in real time, then streams them over serial to an Arduino UNO. The firmware applies per-finger calibration and safety limits and drives 5 servos through a PCA9685 I2C PWM controller. Added moving-average/exponential filtering to smooth out tracking jitter and clamp commands to each finger\'s calibrated range.',
    result: 'Currently finishing calibration and mechanical assembly — photos and a demo video are coming soon.',
  },

  'cpm-scheduler': {
    title: 'Project Timeline Risk Analyzer',
    status: 'Complete',
    stack: ['JavaScript', 'Critical Path Method', 'Monte Carlo Simulation', 'Data Visualization'],
    summary: 'A browser-based critical path scheduler: enter tasks, durations, and dependencies, and it runs a real forward/backward pass plus a Monte Carlo risk simulation on the project finish date.',
    problem: 'A single-point project schedule assumes every task duration is exact, which it never is — teams need to know not just the critical path, but how likely they actually are to hit a given finish date.',
    approach: 'Built a task/dependency table that runs a genuine forward and backward pass to compute each task\'s earliest/latest start and finish and its slack, rendering the result as a Gantt chart and a task-by-task breakdown. Layered a Monte Carlo simulation on top: each task gets an optimistic/likely/pessimistic duration, sampled from a triangular distribution across 2,000 simulated runs, to produce a real probability distribution for the finish date (P50/P80/P90) and a criticality index showing which tasks are critical often enough to deserve close watching even when they\'re not critical in the base-case schedule.',
    result: 'A fully working scheduler that goes beyond a static critical path — live at the link below.',
    links: [
      { label: 'Live Demo', href: 'https://agamb27.github.io/cpm-scheduler' },
      { label: 'Source (GitHub)', href: 'https://github.com/agamb27/cpm-scheduler' },
    ],
  },

  'rubber-band-car': {
    title: 'Rubber-Band Powered Self-Parking Car',
    status: 'Complete',
    stack: ['SolidWorks', 'Laser Cutting', 'Mechanical Design', 'Gear Trains'],
    summary: 'A wind-up, elastic-powered car built to knock over Jenga blocks and coast to a stop in a marked zone — machined from a single sheet of acrylic for MEC322 (Manufacturing Fundamentals).',
    problem: 'The brief: build a self-parking vehicle powered only by a wound rubber band, able to knock over a row of Jenga blocks and stop inside a marked zone — using just one sheet of acrylic plus rubber bands, string, and dowel.',
    approach: 'Compared a direct-drive design, a large-wheel design, and a geared design in a weighted decision matrix scoring torque output, speed control, stability, manufacturability, and reliability. The single-stage gear train won by trading rotational speed for more torque. Modeled the chassis and gear train in SolidWorks, laser-cut it from acrylic, and worked through the force, torque, and energy calculations (Hooke\'s law for the rubber band, gear ratio for torque multiplication) before building it.',
    result: 'The final design produced roughly 0.116 N·m of output torque and 3.05 N of driving force at the wheel — enough to reliably knock over the Jenga blocks while staying controllable. Later added a sweeping acrylic arm to widen the car\'s obstacle-contact range for competition day.',
    banner: '/projects/rubber-band-car/banner.jpg',
    video: '/projects/rubber-band-car/gear-sim.mp4',
    links: [
      { label: 'My Individual Report (PDF)', href: '/projects/rubber-band-car/individual-report.pdf' },
      { label: 'Team Final Report (PDF)', href: '/projects/rubber-band-car/team-report.pdf' },
    ],
  },

  'textbooks': {
    title: 'Self-Authored Course Textbooks',
    status: 'In progress',
    stack: ['LaTeX', 'Overleaf', 'Technical Writing'],
    summary: 'Rewrote my own course notes into full LaTeX-typeset mini-textbooks — theory, worked examples, and theorems — usable by any student, not just TMU\'s.',
    problem: 'Lecture notes are messy and disorganized to study from months later. I wanted a real reference for each course: complete, correct, and readable on its own without needing the original lectures.',
    approach: 'Rebuilt my self-made notes for each course from scratch in Overleaf/LaTeX, covering the full course content with proper theorem statements, derivations, and several worked examples per topic — structured like an actual textbook rather than a slide deck. Course-specific enough to map directly onto TMU\'s syllabi, but written so the underlying material stands on its own for any student taking an equivalent course elsewhere.',
    result: '6 finished so far — Calculus I, Linear Algebra, Physics: Mechanics, Physics: Waves and Fields, General Chemistry, and Engineering Graphical Communication — with more in progress. Also browsable from each course\'s entry in the Academics section below.',
    links: [
      { label: 'MTH140 — Calculus I (PDF)', href: '/notes/mth140.pdf' },
      { label: 'MTH141 — Linear Algebra (PDF)', href: '/notes/mth141.pdf' },
      { label: 'PCS211 — Physics: Mechanics (PDF)', href: '/notes/pcs211.pdf' },
      { label: 'PCS125 — Physics: Waves and Fields (PDF)', href: '/notes/pcs125.pdf' },
      { label: 'CHY102 — General Chemistry (PDF)', href: '/notes/chy102.pdf' },
      { label: 'MEC222 — Engineering Graphical Communication (PDF)', href: '/notes/mec222.pdf' },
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

  'met-eng-competition': {
    title: 'Metropolitan Engineering Competition — 3rd Place',
    status: 'Complete',
    stack: ['Systems Design', 'Embedded Sensors', 'Rapid Prototyping'],
    summary: 'Team AJ placed 3rd out of 14 teams at the 20th Anniversary Metropolitan Engineering Competition — TMU\'s largest engineering competition — across two intense days of re-engineering urban infrastructure.',
    problem: 'A two-day re-engineering challenge with two real urban infrastructure cases: deteriorating Ontario pavements, and urban flash flooding.',
    approach: 'For the pavement case, designed the Adaptive Load-Responsive Detection (ALRD) system — a modular smart pavement panel that senses strain, traffic loads, and temperature/moisture to predict damage before potholes form. For the flooding case, proposed the Real-Time Flood Mitigation & Drainage (RTFMD) system — a smart storm drain with local sensors, energy harvesting, and automated pump/gate control to cut flood risk on city streets. Alongside the technical build, prepared a full engineering report and final presentation covering the design approach, analysis, and results, with teammate Jasmandeep Kang.',
    result: 'Team AJ placed 3rd out of 14 teams at the competition\'s 20th Anniversary event.',
    banner: '/projects/met-eng-competition/alrd.jpg',
    gallery: ['/projects/met-eng-competition/rtfmd.jpg'],
  },
};
