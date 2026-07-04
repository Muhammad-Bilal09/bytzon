
import { PrismaClient } from '@prisma/client';

// Simple slugify function for the script to avoid imports if not configured (and to be self-contained)
function slugify(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

const prisma = new PrismaClient();

async function main() {
    console.log('Starting slug migration...');
    const articles = await prisma.article.findMany();

    console.log(`Found ${articles.length} articles.`);

    for (const article of articles) {
        // Check if slug is already present (if field was optional before, but here we added it as mandatory, so this script might run after schema push where it might be empty string or fail uniqueness if not handled carefully. 
        // Actually, when adding specific required unique field to existing data in Mongo, it can be tricky.
        // For now, let's assume we are backfilling.

        // If slug is missing or empty (assuming we made it optional first or gave a default temporarily, or just updating existing records)
        // Since we added it as `String @unique`, existing docs in Mongo might have trouble if we don't backfill quickly or if we made it optional first.
        // However, Prisma with MongoDB usually handles adding new fields fine, but unique constraint needs data.

        // We will generate slug from heading.
        let slug = slugify(article.heading);

        // Ensure uniqueness
        let uniqueSlug = slug;
        let counter = 1;

        // Simple check against database for collision (this is slow for many records but fine for a blog)
        // using findFirst because slug is not unique in schema yet
        while (await prisma.article.findFirst({ where: { slug: uniqueSlug } })) {
            // Check if it's the SAME article (idempotency)
            const existing = await prisma.article.findFirst({ where: { slug: uniqueSlug } });
            if (existing && existing.id === article.id) {
                break; // It's already set for this one
            }
            uniqueSlug = `${slug}-${counter}`;
            counter++;
        }

        console.log(`Updating article "${article.heading}" with slug: ${uniqueSlug}`);

        await prisma.article.update({
            where: { id: article.id },
            data: { slug: uniqueSlug },
        });
    }

    console.log('Migration completed.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
