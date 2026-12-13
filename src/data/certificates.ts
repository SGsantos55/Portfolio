export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string; // YYYY-MM | YYYY-MM-DD
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  verifyUrl: string | null;
  verifyLabel: string | null; // defaults to "Verify"
  pdf: string | null;
  credentialId: string | null;
  published: boolean;
};

// Newest first. The internship certificate lives in Experience only.
export const certificates: Certificate[] = [
  {
    id: "programiz-python-master",
    title: "Become a Python Master",
    issuer: "Programiz",
    date: "2026-04-05",
    image: {
      src: "/certificates/programiz-python-master.webp",
      alt: "Programiz Professional Certificate: Become a Python Master.",
      width: 1200,
      height: 848,
    },
    verifyUrl: "https://programiz.pro/certificates/detail/4A16B6A98D8C",
    verifyLabel: null,
    pdf: "/certificates/programiz-python-master.pdf",
    credentialId: "4A16B6A98D8C",
    published: true,
  },
  {
    id: "programiz-python-interview",
    title: "Python Interview Questions",
    issuer: "Programiz",
    date: "2026-04-01",
    image: {
      src: "/certificates/programiz-python-interview.webp",
      alt: "Programiz Certificate of Completion: Python Interview Questions.",
      width: 1200,
      height: 848,
    },
    verifyUrl: "https://programiz.pro/certificates/detail/1FDE03017778",
    verifyLabel: null,
    pdf: "/certificates/programiz-python-interview.pdf",
    credentialId: "1FDE03017778",
    published: true,
  },
  {
    id: "programiz-python-intermediate",
    title: "Learn Python Intermediate",
    issuer: "Programiz",
    date: "2026-03-04",
    image: {
      src: "/certificates/programiz-python-intermediate.webp",
      alt: "Programiz Certificate of Completion: Learn Python Intermediate.",
      width: 1200,
      height: 848,
    },
    verifyUrl: "https://programiz.pro/certificates/detail/44C1F6A3A1B6",
    verifyLabel: null,
    pdf: "/certificates/programiz-python-intermediate.pdf",
    credentialId: "44C1F6A3A1B6",
    published: true,
  },
  {
    id: "programiz-python-basics",
    title: "Learn Python Basics",
    issuer: "Programiz",
    date: "2026-03-02",
    image: {
      src: "/certificates/programiz-python-basics.webp",
      alt: "Programiz Certificate of Completion: Learn Python Basics.",
      width: 1200,
      height: 848,
    },
    verifyUrl: "https://programiz.pro/certificates/detail/794DC74BA96A",
    verifyLabel: null,
    pdf: "/certificates/programiz-python-basics.pdf",
    credentialId: "794DC74BA96A",
    published: true,
  },
  {
    id: "outskill-genai-mastermind",
    title: "Generative AI Mastermind",
    issuer: "Outskill",
    date: "2026-02",
    image: {
      src: "/certificates/outskill-genai-mastermind.webp",
      alt: "Outskill Certificate of Completion: Generative AI Mastermind.",
      width: 1200,
      height: 849,
    },
    verifyUrl:
      "https://drive.google.com/file/d/1mgpFWUEzNCeu7poIkzz8J0VsaVbfkdFw/view?usp=sharing",
    verifyLabel: "View Original",
    pdf: "/certificates/outskill-genai-mastermind.pdf",
    credentialId: null,
    published: true,
  },
  {
    id: "coursera-supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Coursera",
    date: "2024-10-08",
    image: {
      src: "/certificates/coursera-supervised-ml.webp",
      alt: "Coursera course certificate: Supervised Machine Learning: Regression and Classification, DeepLearning.AI and Stanford University.",
      width: 1200,
      height: 927,
    },
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/certificate/DYYOCA48EQ9O",
    verifyLabel: null,
    pdf: "/certificates/coursera-supervised-ml.pdf",
    credentialId: null,
    published: true,
  },
];
