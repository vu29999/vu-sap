interface SEOData {
  title: string;
  description: string;
}

const sapjoy = "SAPJOY";

export const seoData: Record<string, SEOData> = {
  home: {
    title: `Home - ${sapjoy}`,
    description: `Welcome to our website. Explore amazing content!`,
  },
  about: {
    title: `About Us - ${sapjoy}`,
    description: `Learn more about our company and team.`,
  },
  news: {
    title: `News - ${sapjoy}`,
    description: `Learn more about our company and team.`,
  },
  contact: {
    title: `Contact Us - ${sapjoy}`,
    description: `Get in touch with us for any inquiries.`,
  },
  login: {
    title: `Login - ${sapjoy}`,
    description: `Get in touch with us for any inquiries.`,
  },
  membership: {
    title: `Membership - ${sapjoy}`,
    description: `Get in touch with us for any inquiries.`,
  },
  individualMember: {
    title: `Individual Member - ${sapjoy}`,
    description: `Get in touch with us for any inquiries.`,
  },
  findingPasswords: {
    title: `Finding Passwords - ${sapjoy}`,
    description: `Get in touch with us for any inquiries.`,
  },
};

export const getSEOData = (page: string): SEOData | null => {
  return seoData[page] || null;
};
