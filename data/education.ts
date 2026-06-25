export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startDate: string;
  endDate: string;
  status: "completed" | "in-progress";
  description: string;
}

export const education: Education[] = [
  {
    id: "1",
    degree: "BS Software Engineering",
    field: "Software Engineering",
    institution: "The Islamia University of Bahawalpur",
    startDate: "2021",
    endDate: "2025",
    status: "in-progress",
    description: "Currently pursuing BS Software Engineering at The Islamia University of Bahawalpur.",
  },
];
