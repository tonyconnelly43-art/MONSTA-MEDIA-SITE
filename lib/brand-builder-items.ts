export type BrandBuilderItem = {
  id: string;
  label: string;
  description: string;
};

export const brandBuilderItems: BrandBuilderItem[] = [
  { id: 'logo-mascot', label: 'Logo, Mascot & Icon Design', description: 'A custom mark built around a character or icon, not a stock template.' },
  { id: 'van-wrap', label: 'Van & Fleet Wrap Design', description: 'Full or partial wrap design for your work vehicles.' },
  { id: 'uniforms', label: 'Uniform & Apparel Design', description: 'Shirt, jacket, and hat artwork that matches your brand.' },
  { id: 'business-cards', label: 'Business Cards', description: 'Print-ready business card design.' },
  { id: 'yard-signs', label: 'Yard Signs', description: 'Job-site and lawn sign design.' },
  { id: 'flyers-door-hangers', label: 'Flyers & Door Hangers', description: 'Door hanger and flyer design for local marketing.' },
  { id: 'brochures', label: 'Brochures', description: 'Trifold or multi-page brochure design.' },
  { id: 'website', label: 'Website Design', description: 'A custom, SEO-ready website for your business.' },
  { id: 'signage-stickers', label: 'Signage & Stickers', description: 'Equipment stickers, banners, and other signage.' },
];
