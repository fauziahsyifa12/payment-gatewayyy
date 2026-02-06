import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.service.createMany({
    data: [
      { title: "Website Development", price: 500 },
      { title: "UI/UX Design", price: 150 },
      { title: "SEO Optimization", price: 200 },
      { title: "E-Commerce Solution", price: 700 },
      { title: "Landing Page", price: 100 },
      { title: "Mobile App Design", price: 300 },
      { title: "Branding & Identity", price: 250 },
      { title: "Website Maintenance", price: 100 },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(console.error);
