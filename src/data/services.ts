export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Layout' | 'AppWindow' | 'Tool' | 'Compass';
}

export const services: ServiceItem[] = [
  {
    id: "home-interiors",
    title: "Home Interiors",
    description: "Thoughtful interior solutions designed around your lifestyle, space, and everyday needs.",
    iconName: "Layout"
  },
  {
    id: "windows-frames",
    title: "Window & Frame Solutions",
    description: "Custom window and frame work with careful attention to finish, fit, and functionality.",
    iconName: "AppWindow"
  },
  {
    id: "custom-interior-work",
    title: "Custom Interior Work",
    description: "Tailored solutions designed to suit individual spaces and specific client requirements.",
    iconName: "Tool"
  },
  {
    id: "interior-finishing",
    title: "Interior Finishing",
    description: "Careful execution with strong emphasis on clean detailing, material longevity, and final finish quality.",
    iconName: "Compass"
  }
];
