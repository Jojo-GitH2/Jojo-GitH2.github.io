export const siteConfig = {
  name: "Jonah Uka C.",
  title: "Cloud & DevOps Engineer | AWS, Terraform & CI/CD",
  description:
    "Cloud & DevOps Engineer specializing in AWS, Azure, and GCP, Terraform infrastructure automation, Kubernetes, IAM security, and zero-touch CI/CD pipelines.",
  accentColor: "#1d4ed8",
  social: {
    email: "jonah.uka@gmail.com",
    linkedin: "https://linkedin.com/in/jonah-uka",
    twitter: "https://x.com/the__big__fish",
    github: "https://github.com/Jojo-GitH2",
  },
  aboutMe:
    "Cloud & DevOps Engineer with over 2 years of hands-on experience architecting, securing, and maintaining enterprise PaaS, containerized, and multi-cloud environments. I specialize in Kubernetes, Terraform, Ansible, AWS, Azure, GCP, zero-trust IAM governance, and CI/CD automation, backed by AWS CloudOps, Security Specialty, and Solutions Architect certifications.",
  skills: [
    "AWS",
    "Azure",
    "GCP",
    "Terraform",
    "Ansible",
    "Docker",
    "Kubernetes (EKS & AKS)",
    "KCNA",
    "GitHub Actions",
    "CircleCI",
    "IAM & Zero-Trust Security",
    "Linux Administration",
    "Bash",
    "PowerShell",
    "Python",
  ],
  projects: [
    {
      name: "Zone Tribe Cross-Platform Crypto Wallet",
      description:
        "Built a cross-platform crypto wallet with a React and TypeScript frontend and ASP.NET Core backend. Integrated Nethereum for blockchain communication on the SepoliaETH test network and deployed the application tiers with Docker and environment-based configuration.",
      link: "https://github.com/Jojo-GitH2/zone-tribe-wallet-frontend",
      skills: ["React", "TypeScript", "ASP.NET Core", "Nethereum", "Docker"],
    },
    {
      name: "Multi-Cloud API Infrastructure",
      description:
        "Engineered a reliable Python Flask API across AWS and GCP to calculate financial trading strategy risk metrics. Used Google App Engine, AWS EC2, Systems Manager, DynamoDB, and Lambda to run a secure, managed multi-cloud application.",
      link: "https://github.com/Jojo-GitH2/Flask-Web-App---Blog",
      skills: ["Python", "Flask", "AWS", "GCP", "DynamoDB", "Lambda"],
    },
    {
      name: "Automated AKS Deployment with Terraform",
      description:
        "Developed a Flask web application and automated deployment to Azure Kubernetes Service using Terraform and GitHub Actions. Built a container CI/CD pipeline with reversible database migration rollbacks and production-focused deployment automation.",
      link: "https://github.com/Jojo-GitH2/altschool-final-project",
      skills: ["Azure", "AKS", "Terraform", "GitHub Actions", "Docker", "Flask"],
    },
    {
      name: "Microservices Architecture with Amazon EKS",
      description:
        "Deployed multi-tenant Socks Shop and Voting App microservices to Amazon EKS using Terraform, Docker, and Helm. Implemented CircleCI delivery pipelines, Prometheus and Grafana observability, and Nginx reverse proxy infrastructure.",
      link: "https://github.com/Jojo-GitH2/terraform-mini-project-altschool",
      skills: ["AWS", "EKS", "Terraform", "Docker", "Helm", "CircleCI"],
    },
    {
      name: "AWS Multi-AZ Resilient Application",
      description:
        "Provisioned fault-tolerant infrastructure across multiple AWS availability zones using Terraform, Application Load Balancers, Route 53, and Ansible. Hardened EC2 instances against Center for Internet Security benchmarks.",
      link: "",
      skills: ["AWS", "Terraform", "EC2", "Route 53", "Ansible", "CIS"],
    },
  ],
  experience: [
    {
      company: "Igoglobal International Inc. — Hybrid",
      title: "DevOps Engineer (Cloud & Platform)",
      dateRange: "December 2024 - Present",
      bullets: [
        "Architected decoupled CI/CD pipelines for .NET backends and TypeScript frontends, accelerating release cycles and introducing artifact caching for faster production responses.",
        "Managed, containerized, and decoupled core applications across Google Cloud Run and AWS App Runner with strict environment separation and secure network boundaries.",
        "Governed enterprise IAM permissions across all environments to enforce zero-trust and least-privilege security architectures.",
        "Audited multi-cloud resource consumption and AWS SES access, scaling daily messaging capacity by 25,000% from 200 to 50,000 messages.",
        "Replaced a SaaS messaging workflow with a self-hosted Sendy instance and integrated Google Forms, SMS, and email notifications through Africa's Talking API.",
        "Migrated enterprise communications to Zoho Mail, managing DNS configurations and user provisioning workflows.",
      ],
    },
    {
      company: "Zone — Remote",
      title: "Graduate Software Engineer Intern",
      dateRange: "December 2024 - June 2025",
      bullets: [
        "Collaborated on distributed system development and software engineering workflows to deliver reliable, high-quality cloud-native applications.",
      ],
    },
    {
      company: "BlueCedar Foundation For Skills And Youth Empowerment — Remote",
      title: "Lead Mentor (Cloud & DevOps)",
      dateRange: "January 2024 - October 2024",
      bullets: [
        "Engineered foundational and intermediate cloud engineering curricula and led weekly practical laboratory sessions for entry-level cloud practitioners.",
      ],
    },
    {
      company: "Knixat (A Perizer Company) — Remote",
      title: "Azure DevOps Intern",
      dateRange: "September 2023 - December 2023",
      bullets: [
        "Executed deliverables across 10+ cloud infrastructure projects using Agile sprints.",
        "Automated infrastructure provisioning for Azure Functions, Logic Apps, and static websites using Terraform.",
      ],
    },
  ],
  education: [
    {
      school: "University of Lagos — Lagos, Nigeria",
      degree: "B.Sc., Biomedical Engineering",
      dateRange: "",
      achievements: [],
    },
    {
      school: "AltSchool Africa — Lagos, Nigeria",
      degree: "Diploma, School of Software Engineering — Cloud",
      dateRange: "",
      achievements: [],
    },
    {
      school: "Yaba College of Technology — Lagos, Nigeria",
      degree: "National Diploma, Computer Engineering",
      dateRange: "",
      achievements: [],
    },
  ],
  certifications: [
    "AWS Certified CloudOps Engineer – Associate",
    "AWS Certified Security – Specialty",
    "AWS Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "Kubernetes and Cloud Native Associate (KCNA)",
    "Google IT Support Specialization",
  ],
  volunteer: [
    {
      organization: "AltSchool Africa",
      role: "Mentor",
      dateRange: "March 2023 - December 2023",
      description: "Guided a pod of 20+ engineering learners across frontend, backend, and cloud tracks.",
    },
    {
      organization: "Cecure Intelligence Limited Academy",
      role: "Student Advocate",
      dateRange: "March 2023 - October 2023",
      description: "Managed communication loops and program dynamics across a matrixed team of 18 advocates.",
    },
    {
      organization: "Google Developer Student Club, University of Lagos",
      role: "Member",
      dateRange: "February 2020 - October 2024",
      description: "Organized technology-focused events and supported operations and welfare activities.",
    },
  ],
};
