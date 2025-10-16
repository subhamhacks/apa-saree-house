import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // --- CREATE CATEGORIES ---
  const silkCategory = await prisma.category.create({
    data: {
      name: 'Silk Sarees',
      slug: 'silk-sarees',
    },
  });

  const cottonCategory = await prisma.category.create({
    data: {
      name: 'Cotton Sarees',
      slug: 'cotton-sarees',
    },
  });

  console.log('Created main categories...');

  // --- CREATE SUB-CATEGORIES ---
  await prisma.category.create({
    data: {
        name: 'Bomkai Silk',
        slug: 'bomkai-silk',
        parentId: silkCategory.id,
    }
  });

  await prisma.category.create({
    data: {
        name: 'Sambalpuri Cotton',
        slug: 'sambalpuri-cotton',
        parentId: cottonCategory.id,
    }
  });
  console.log('Created sub-categories...');


  // --- CREATE PRODUCTS ---
  await prisma.product.createMany({
    data: [
      {
        name: 'Classic Red Sambalpuri Cotton Saree',
        description: 'A beautiful handwoven Sambalpuri cotton saree in a classic red, perfect for festive occasions. Features traditional ikat patterns.',
        specifications: 'Material: 100% Cotton, Weave: Ikat, Blouse Piece: Yes',
        price: 4500,
        stock: 15,
        categoryId: cottonCategory.id,
        images: [
          '/products/sambalpuri_red_1.jpg',
          '/products/sambalpuri_red_2.jpg',
        ],
      },
      {
        name: 'Elegant Black Bomkai Silk Saree',
        description: 'Exquisite Bomkai silk saree in elegant black with intricate threadwork on the pallu. A timeless piece for any wardrobe.',
        specifications: 'Material: Pure Silk, Weave: Bomkai, Blouse Piece: Yes',
        price: 12500,
        stock: 8,
        categoryId: silkCategory.id,
        images: [
            '/products/bomkai_black_1.jpg',
            '/products/bomkai_black_2.jpg',
        ],
      },
      {
        name: 'Vibrant Pasapalli Silk Saree',
        description: 'A vibrant Pasapalli silk saree featuring the iconic checkerboard pattern. A masterpiece of Odia weaving.',
        specifications: 'Material: Pure Silk, Weave: Pasapalli, Blouse Piece: Yes',
        price: 18000,
        stock: 5,
        categoryId: silkCategory.id,
        images: [
            '/products/pasapalli_1.jpg',
            '/products/pasapalli_2.jpg',
        ],
      },
    ],
  });
  console.log('Created sample products...');
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });