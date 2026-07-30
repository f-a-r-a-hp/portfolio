// ============================================================================
// PROJECT DATA
// ----------------------------------------------------------------------------
// This is the only file you need to touch to update your projects.
// - Replace `image` and `gallery` paths with your own screenshots once ready
//   (drop files into src/assets/images/projects/ and update the imports below).
// - Set `github` / `liveDemo` to a real URL to enable that button, or leave
//   them as `null` to have the button render disabled automatically.
// ============================================================================

// --- Placeholder images (swap these imports for your own screenshots) ------
import busThumb from '../assets/images/projects/bus-thumb.svg'
import bus1 from '../assets/images/projects/bus-1.svg'
import bus2 from '../assets/images/projects/bus-2.svg'
import bus3 from '../assets/images/projects/bus-3.svg'

import shopThumb from '../assets/images/projects/shop-thumb.svg'
import shop1 from '../assets/images/projects/shop-1.svg'
import shop2 from '../assets/images/projects/shop-2.svg'
import shop3 from '../assets/images/projects/shop-3.svg'

import bloodThumb from '../assets/images/projects/covor.png.jpeg'
import blood1 from '../assets/images/projects/donor search.png.jpeg'
import blood2 from '../assets/images/projects/request.png.jpeg'
import blood3 from '../assets/images/projects/donor profile.png.jpeg'

export const projects = [
  {
    id: 'student-bus-management',
    number: '01',
    title: 'Student Bus Management System',
    tagline: 'Campus transportation, routed and scheduled.',
    description:
      'A university transportation management system for managing routes, schedules, bus allocation, and student transportation.',
    fullDescription:
      'A full-stack Laravel application built to help university transport offices manage the day-to-day complexity of campus bus operations. Administrators can define routes, assign buses and drivers, publish schedules, and track which students are allocated to which routes — replacing what was previously handled through spreadsheets and word of mouth.',
    features: [
      'Role-based access for admins, drivers, and students',
      'Route creation with stop sequencing and scheduling',
      'Bus and driver allocation per route',
      'Student registration and seat allocation per route',
      'Searchable, filterable schedule views',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'Blade', 'Bootstrap'],
    status: 'Completed',
    statusTone: 'done',
    challenges:
      'Keeping route, schedule, and allocation data consistent as records change was the hardest part — a dropped student or reassigned bus needed to cascade correctly everywhere else without leaving orphaned records.',
    learned:
      'Went deeper on Laravel\'s Eloquent relationships and query scopes to enforce that consistency at the model layer instead of patching it in the UI, and got much more comfortable structuring a multi-role Blade front end.',
    image: busThumb,
    gallery: [bus1, bus2, bus3],
    github: null,
    liveDemo: null,
    accent: 'linear-gradient(135deg,#2563EB,#60A5FA)',
    accentSolid: '#2563EB',
  },
  {
    id: 'super-shop-management',
    number: '02',
    title: 'Super Shop Management System',
    tagline: 'Inventory, billing, and sales — in one place.',
    description:
      'Inventory management, billing, product management and sales reporting system for retail businesses.',
    fullDescription:
      'A desktop-style Java application for small-to-mid-size retail shops, covering the full loop from stocking a product to billing a customer to reporting on sales performance. Built with a focus on speed at the checkout counter and accuracy in the inventory records behind it.',
    features: [
      'Product catalog with stock levels and low-stock alerts',
      'Point-of-sale billing with itemized receipts',
      'Purchase and sales history per product',
      'Sales reporting by day, product, and category',
      'User accounts with basic role permissions',
    ],
    technologies: ['Java', 'MySQL', 'JDBC', 'Swing'],
    status: 'Completed',
    statusTone: 'done',
    challenges:
      'Making sure stock levels stayed accurate under concurrent billing operations was tricky — two cashiers finalizing sales on the same low-stock item at once could easily oversell it without careful transaction handling.',
    learned:
      'Learned to reach for database transactions and row-level checks instead of trusting application-level logic alone, and picked up a much better sense of how to design a relational schema for inventory-style problems.',
    image: shopThumb,
    gallery: [shop1, shop2, shop3],
    github: null,
    liveDemo: null,
    accent: 'linear-gradient(135deg,#0F172A,#334155)',
    accentSolid: '#334155',
  },
  {
    id: 'blood-donation-management',
    number: '03',
    title: 'Blood Donation Management System',
    tagline: 'Connecting donors with the people who need them.',
    description:
      'A responsive web application connecting blood donors with recipients while maintaining donor information.',
    fullDescription:
      'A responsive Laravel web app that lets recipients search for compatible donors by blood group and location, while giving donors a simple profile to manage their availability and donation history. Designed with the urgency of the use case in mind — search and contact flows are kept as short as possible.',
    features: [
      'Donor registration with blood group, location, and availability',
      'Search and filter donors by group and area',
      'Donation history tracking per donor',
      'Request system for recipients to reach out to matching donors',
      'Fully responsive layout for use on mobile during emergencies',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    status: 'Completed',
    statusTone: 'done',
    challenges:
      'Balancing donor privacy with recipient urgency was the core design tension — recipients need enough information to act quickly, without exposing donors\' full contact details to anyone who searches.',
    learned:
      'Worked through a request-based contact model instead of exposing raw donor details, which taught me a lot about designing data visibility around real privacy needs rather than just technical convenience.',
    image: bloodThumb,
    gallery: [blood1, blood2, blood3],
    github: null,
    liveDemo: null,
    accent: 'linear-gradient(135deg,#10B981,#60A5FA)',
    accentSolid: '#10B981',
  },
]
