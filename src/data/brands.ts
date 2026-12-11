export type Brand = {
  name: string;
  slug: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const brands: Brand[] = [
  { name: 'MILLS', slug: 'mills', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/mills/featured.jpg', featured: true },
  { name: '910 Nineten', slug: '910-nineten', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/910-nineten/featured.jpg', featured: true },
  { name: 'Ortuseight', slug: 'ortuseight', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/ortuseight/featured.jpg' },
  { name: 'Capslocak', slug: 'capslocak', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/capslocak/featured.jpg' },
  { name: 'Manta Liberta', slug: 'manta-liberta', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/manta-liberta/featured.jpg' },
  { name: 'Ballerbro', slug: 'ballerbro', description: 'Deskripsi brand akan ditambahkan setelah materi resmi tersedia.', image: '/images/brands/ballerbro/featured.jpg' },
];
