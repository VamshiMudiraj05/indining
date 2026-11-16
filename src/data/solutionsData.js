import {
  Building2,
  GraduationCap,
  Briefcase,
  Laptop,
  BookOpen,
  Coffee,
  Sparkles,
  Users,
  Clock,
  ShieldCheck,
  Zap,
  TrendingUp,
} from 'lucide-react';
import { IMAGES } from './assets';

export const SOLUTIONS = {
  corporate: {
    id: 'corporate',
    title: 'Corporate Dining Solutions',
    tagline: 'Transforming office cafeterias into energetic hubs of collaboration and productivity.',
    image: IMAGES.corporateDining,
    description: 'Modern enterprises recognize that the cafeteria is no longer merely a place to eat—it is the social heart of the workplace. InDining & Co. designs and operates corporate food environments that attract top talent, boost morale, and keep teams energized throughout rigorous workdays.',
    segments: [
      {
        title: 'IT Parks & Tech Hubs',
        desc: 'Multi-shift culinary infrastructure supporting 24/7 engineering teams with diverse international menus, night cafés, and rapid turnarounds.',
        icon: Laptop,
        highlights: ['24/7 Operations Support', 'High-throughput grab & go', 'Mobile ordering integration'],
      },
      {
        title: 'Corporate Headquarters',
        desc: 'Refined dining lounges reflecting executive brand standards, complete with barista coffee corners, chef-crafted daily specials, and client reception catering.',
        icon: Briefcase,
        highlights: ['Executive dining suites', 'Artisanal espresso lounges', 'Dietary-curated menus'],
      },
      {
        title: 'Business Campuses & SEZs',
        desc: 'Comprehensive multi-building dining ecosystems balancing high-volume main cafeterias with decentralized micro-cafés and outdoor food plazas.',
        icon: Building2,
        highlights: ['Campus-wide dining logistics', 'Multi-vendor food court layouts', 'Seasonal pop-ups & live stations'],
      },
      {
        title: 'Employee Cafeterias',
        desc: 'Warm, inviting spaces featuring rotational weekly menus, balanced wholesome nutrition, and comfortable communal seating designed for genuine decompression.',
        icon: Coffee,
        highlights: ['Wholesome comfort foods', 'Transparent allergen indicators', 'Acoustically tuned seating'],
      },
      {
        title: 'Managed Dining Spaces',
        desc: 'Turnkey facility stewardship handling everything from kitchen utilities, waste management, deep cleaning, and health inspector audits.',
        icon: ShieldCheck,
        highlights: ['Complete facility oversight', 'Daily hygiene audits', 'Zero-downtime maintenance'],
      },
    ],
    features: [
      {
        title: 'Workforce Wellness',
        desc: 'Menus formulated with balanced macronutrients to prevent mid-afternoon energy crashes and support sustained mental focus.',
      },
      {
        title: 'Seamless Digital Flow',
        desc: 'Smart badge scanning, app pre-ordering, and self-checkout counters eliminate waiting in line during standard 1:00 PM rush peaks.',
      },
      {
        title: 'Talent Retention Driver',
        desc: 'A vibrant, world-class dining hall is one of the most visible daily perks employees appreciate when returning to physical offices.',
      },
    ],
  },

  educational: {
    id: 'educational',
    title: 'Educational Dining Solutions',
    tagline: 'Nourishing minds and building lifelong campus memories through wholesome food.',
    image: IMAGES.studentCommunity,
    description: 'Higher education institutions require dining partners that understand student life—providing nourishing, comforting, and affordable meals that fuel intense academic study and extracurricular vitality in an inclusive atmosphere.',
    segments: [
      {
        title: 'Universities & Higher Ed',
        desc: 'Multi-facility dining operations serving thousands of students, faculty, and visiting scholars with diverse culinary backgrounds and cultural traditions.',
        icon: GraduationCap,
        highlights: ['Scalable mass catering', 'Culturally inclusive recipes', 'Semester meal subscription plans'],
      },
      {
        title: 'Colleges & Institutes',
        desc: 'Efficient, high-speed cafeteria formats tailored to fast-paced student schedules between morning lectures and afternoon laboratory sessions.',
        icon: BookOpen,
        highlights: ['Budget-friendly healthy meals', 'Speed-optimized serving bays', 'Grab-and-go snack stations'],
      },
      {
        title: 'Campus Cafeterias',
        desc: 'Community-centric social hubs where students gather to collaborate on projects, study over coffee, or recharge after athletic practices.',
        icon: Users,
        highlights: ['Wi-Fi enabled student zones', 'Extended evening study hours', 'Customizable bowl concepts'],
      },
      {
        title: 'Student Food Courts',
        desc: 'Dynamic multi-counter spaces featuring popular student favorites, artisan sandwiches, regional street flavors, and healthy juice bars.',
        icon: Zap,
        highlights: ['Multi-brand counter choices', 'Nutritious & affordable pricing', 'Youthful vibrant aesthetics'],
      },
      {
        title: 'Institutional Dining Facilities',
        desc: 'Residential dining halls with rigorous safety standards, seasonal rotations, festive celebrations, and student advisory committee engagement.',
        icon: ShieldCheck,
        highlights: ['Residential 3-meal programs', 'Festival & special event feasts', 'Open kitchen transparency'],
      },
    ],
    features: [
      {
        title: 'Affordable Wholesome Nutrition',
        desc: 'Balanced meals designed in consultation with nutritionists to provide wholesome energy for students on campus budgets.',
      },
      {
        title: 'Diverse Regional Comforts',
        desc: 'Menus accommodating pan-Indian and global tastes so students living away from home always find comforting, familiar flavors.',
      },
      {
        title: 'Late Night Fuel',
        desc: 'Flexible cafeteria hours and night library snack counters that accommodate exam weeks and project crunch schedules.',
      },
    ],
  },
};

