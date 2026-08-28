export interface TestimonialItem {
  id: string;
  author: string;
  rating: number;
  content: string;
  date?: string;
  verified: boolean;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "review-1",
    author: "Rmesh Mama",
    rating: 5,
    content: "Nice work... window frame work, neat finishing.",
    verified: true
  },
  {
    id: "review-2",
    author: "Sathish",
    rating: 5,
    content: "Neat finishing and high-quality home work.",
    verified: true
  },
  {
    id: "review-3",
    author: "Umapathi G",
    rating: 5,
    content: "Good workmanship and reliable interior work.",
    verified: true
  }
];
