export interface GalleryProject {
  title: string;
  category: "Roofing" | "Plumbing" | "Painting" | "Kitchen/Bath" | "Waterproofing";
  beforeImage: string;
  afterImage: string;
  year: string;
}

export const galleryData: GalleryProject[] = [
  {
    title: "Skyline Industrial Roof",
    category: "Roofing",
    beforeImage: "https://images.unsplash.com/photo-1508450859948-4e04f9ad548b?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1635424710928-0544e8bc1294?q=80&w=2070&auto=format&fit=crop",
    year: "2023"
  },
  {
    title: "Urban Loft Kitchen",
    category: "Kitchen/Bath",
    beforeImage: "https://images.unsplash.com/photo-1556911220-e15224bbaf39?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
    year: "2024"
  },
  {
    title: "Victorian Manor Exterior",
    category: "Painting",
    beforeImage: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
    year: "2023"
  },
  {
    title: "Basement Waterproofing",
    category: "Waterproofing",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=2070&auto=format&fit=crop",
    year: "2022"
  },
  {
    title: "Central Office Plumbing",
    category: "Plumbing",
    beforeImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=2070&auto=format&fit=crop",
    year: "2023"
  },
  {
    title: "Modern Bathroom Suite",
    category: "Kitchen/Bath",
    beforeImage: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2070&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2070&auto=format&fit=crop",
    year: "2024"
  }
];
