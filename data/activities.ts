// User-supplied student leadership, separate from the employment list.
type TechnicalActivity = {
  organization: string;
  institution?: string;
  organizationUrl: string;
  role?: string;
  type: string;
  dates?: string;
  responsibilities?: string[];
  description?: string;
  technicalMetadata?: string[];
};

export const technicalActivities: { title: string; entries: TechnicalActivity[] } = {
  title: "Student Leadership",
  entries: [
    {
      organization: "NYU HPC VIP",
      organizationUrl:
        "https://engineering.nyu.edu/research/student-research/vertically-integrated-projects/vip-teams/high-performance-computing",
      role: "Graduate Student Researcher",
      type: "Vertically Integrated Projects",
      description:
        "Currently managing: the allocation of shared GPU resources across research projects within NYU’s High Performance Computing (HPC) VIP team.",
    },
    {
      organization: "Delta Force",
      institution: "NIT Trichy",
      organizationUrl: "https://delta.nitt.edu",
      type: "Student Technical Organization",
      dates: "Sep 2020 – May 2023",
      responsibilities: [
        "Head - Delta Winter of Code",
        "Manager - Pragyan CTF",
        "Web Operations - Pragyan & Sensors",
      ],
      description:
        "Led open-source initiatives, managed cybersecurity events, and contributed to web and CTF infrastructure at NIT Trichy.",
      technicalMetadata: [
        "Open Source",
        "CTF / Security",
        "AES/RSA",
        "Kubernetes",
      ],
    },
  ],
};
