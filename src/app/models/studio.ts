export type CategoryId = 'all' | 'classic' | 'gel' | 'art';
export interface Category { id: CategoryId; label: string; }
export interface Service { id: string; name: string; description: string; price: number; category: Exclude<CategoryId,'all'>; duration: string; tone: string; }
export interface GalleryPhoto { id: string; title: string; image: string; alt: string; credit: string; source: string; }
export interface Review { id: string; name: string; text: string; example: boolean; }
export interface Studio { brand: string; tagline: string; demo: boolean; whatsapp: string; hero: {eyebrow:string;title:string;description:string;image:string;alt:string}; about:string; categories:Category[]; services:Service[]; gallery:GalleryPhoto[]; reviews:Review[]; }
