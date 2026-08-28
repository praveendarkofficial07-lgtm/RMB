import project1 from '../assets/images/waran_project_1.png';
import project2 from '../assets/images/waran_project_2.png';
import project3 from '../assets/images/waran_project_3.png';
import project4 from '../assets/images/waran_project_4.png';
import project5 from '../assets/images/waran_project_5.png';

export interface ProjectItem {
  id: string;
  image: string;
  category: 'Interiors' | 'Windows & Frames' | 'Residential' | 'Custom Work';
  label: string;
  title: string;
  description: string;
}

export const projects: ProjectItem[] = [
  {
    id: "project-1",
    image: project1,
    category: "Windows & Frames",
    label: "Window & Frame Work",
    title: "Precision Window Fitting",
    description: "Custom frame installation showing clean seams, hardware integration, and precise finishing."
  },
  {
    id: "project-2",
    image: project2,
    category: "Interiors",
    label: "Residential Interior",
    title: "Custom Room Transformation",
    description: "Completed residential space focusing on layout optimization, custom fitments, and smooth visual finishing."
  },
  {
    id: "project-3",
    image: project3,
    category: "Custom Work",
    label: "Custom Home Work",
    title: "Bespoke Fitting & Detailing",
    description: "Custom crafted woodwork detailing, matching the exact spatial dimensions and layout requirements."
  },
  {
    id: "project-4",
    image: project4,
    category: "Windows & Frames",
    label: "Window & Frame Work",
    title: "Custom Frame Assembly",
    description: "Tailored framing solutions built for durability and high functional efficiency."
  },
  {
    id: "project-5",
    image: project5,
    category: "Interiors",
    label: "Residential Interior",
    title: "Interior Woodwork Finishing",
    description: "Detailed wood paneling and cabinetry finishing, providing a clean surface treatment and clean execution."
  }
];
