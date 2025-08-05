import { connectDB } from "../mongodb/connection";
import { seedProducts } from "./data/products.seed";
import { seedUsers } from "./data/users.seed";

const runSeeds = async () => {
  await connectDB();

  console.log("🌱 Seeding data...");
  await seedUsers();
  await seedProducts();

  console.log("✅ Seeding completed.");
  process.exit(0);
};

runSeeds().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
