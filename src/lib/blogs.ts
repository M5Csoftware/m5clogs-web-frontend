export interface BlogBlock {
  type:
    | "paragraph"
    | "subheading"
    | "list"
    | "callout"
    | "image"
    | "heading"
    | "divider"
    | "slideshow"
    | "table";
  text?: string;
  items?: string[];
  style?: string;
  src?: string;
  alt?: string;
  caption?: string;
  layout?: string;
  images?: Array<{ src: string; alt?: string; caption?: string }>;
  buttonText?: string;
  buttonLink?: string;
  tableData?: string[][];
}

export interface BlogPost {
  id?: string;
  _id?: string;
  slug: string;
  category: string;
  icon: string;
  tag: string;
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  readTime: string;
  thumbClass: string;
  featured?: boolean;
  publishedDate: string;
  bannerImage?: string;
  bannerImageAlt?: string;
  mobileBannerImage?: string;
  mobileBannerImageAlt?: string;
  previewImage?: string;
  previewImageAlt?: string;
  author: {
    name: string;
    avatarInitials: string;
  };
  content: BlogBlock[];
}

export const BLOG_CATEGORIES = [
  { id: "guides", label: "Import Guides" },
  { id: "skincare", label: "Korean Skincare" },
  { id: "food", label: "Korean Food & Snacks" },
  { id: "logistics", label: "Logistics & Compliance" },
  { id: "news", label: "Company News" },
];
