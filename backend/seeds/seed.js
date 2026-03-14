import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "../models/Category.js";
import slugify from "../utils/slugify.js";

dotenv.config();

const categoriesData = {
  "Man of the Year": {
    image: "/images/man-of-the-year.jpg",
    nominees: [
      'David "Goombi" Agunbiade',
      "Sanusi Olamilekan",
      "UTCHMANJUSTICE THE BRAND",
      "Ogeniyi Isaac",
      "@duskwithdavidiii",
      "Mr BELLEZA",
      "Abel Nwachinemerem",
      "Ogbuagu Nzube",
      "Ajayi Adeoluwa",
    ],
  },
  "Woman of the Year": {
    image: "/images/woman-of-the-year.jpg",
    nominees: [
      "UCHE",
      "Oluwatamilore Olatoye (Tamitoye)",
      "@_sharononwo",
      "Chinenye Chine (Nenye)",
      "Nicole Ugwueze (missnikholas)",
    ],
  },
  "Most Influential Male": {
    image: "/images/most-influential-male.jpg",
    nominees: [
      "Sanusi Olamilekan",
      "Femi Majekodunmi (MAJEKS)",
      "Sultankamsi",
      "MR BELLEZA",
      "Great Shinade",
      "Ajayi Adeoluwa",
    ],
  },
  "Most Influential Female": {
    image: "/images/most-influential-female.jpg",
    nominees: [
      "Oluwatamilore Olatoye (Tamitoye)",
      "BigNezz",
      "Nicole Ugwueze (missnikholas)",
    ],
  },
  "Most Social Male": {
    image: "/images/most-social-male.jpg",
    nominees: ["Bald boy", "Ace king", "Sultankamsi", "Yazee"],
  },
  "Most Social Female": {
    image: "/images/most-social-female.png",
    nominees: [
      "Owoeye success",
      "Sai",
      "Oluwatamilore Olatoye (Tamitoye)",
      "BigNezz",
      "Nicole Ugwueze (missnikholas)",
      "Leenah",
    ],
  },
  "Sportsman of the year": {
    image: "/images/sports-man-of-the-year.jpg",
    nominees: [
      "Willingness(Jamson)",
      "Yusuf Jamal",
      "@duskwithdavidiii_",
      "Smart",
      "Muppy",
      "@niyi_jr_",
    ],
  },
  "Sportswoman of the year": {
    image: "/images/sports-woman-of-the-year.jpg",
    nominees: [
      "Blessing Fifi Emechebe",
      "Dabeluum",
      "Sultan",
      "Daniella",
      "@itssimplyese",
    ],
  },
  "Most Fashionable Male": {
    image: "/images/most-fashionable-male.jpg",
    nominees: [
      "UTOCHMANJUSTICE THE BRAND",
      "Tito Nwafor",
      "Igb",
      "@me_love_bress",
      "Bald boy",
      "@duskwithdavidiii_",
      "@cruisewith_soma",
    ],
  },
  "Most Fashionable Female": {
    image: "/images/most-fashionable-female.jpg",
    nominees: [
      "Ellie Kay",
      "Nicole Ugwueze (missnikholas)",
      "Angel Ngozi",
      "Temiloluwa Asagunla (temi_ladele)",
      "Redhotsasa",
    ],
  },
  "Graphic Designer of the Year": {
    image: "/images/graphic-designer-of-the-year.jpg",
    nominees: [
      "Axios Design (Amari David)",
      "Jkdesigns",
      "Grafixsage",
      "The Graphic Evangelist",
      "Uwaje Benedict Chukwunonso (bnu_creative)",
      "@duskwithdavidii",
      "Michael",
      "@panoram.ic_",
    ],
  },
  "Photographer of the Year": {
    image: null,
    nominees: [
      "KrayEON",
      "Pazz",
      "GEN PHOTOGRAPHY (Nelson)",
      "CHRISTAR CONCEPT",
      "@panoram.ic_",
      "@duskwithdavidii",
      "@eniojustudio",
      "EmyMike1",
      "Henshaw Lens (MMC)",
    ],
  },
  "Videographer of the Year": {
    image: null,
    nominees: [
      "@ifeanyimecha",
      "@eniojustudio",
      "OFUKA",
      "Damian Visuals",
      "Razmek visuals",
      "Henshaw Lens(MMC)",
      "Clipped by utchmanjustice",
      "@duskwithdavidiii_",
      "Sai",
    ],
  },
  "Content Creator of the Year": {
    image: null,
    nominees: [
      "Ayo(vibeswithayyy)",
      "UTOHMANJUSTICE THE BRAND",
      "Redhotasa",
      "Sai",
      "Orewiththeclover",
      "Tomiwa",
      "JessansNic (TikTok)",
    ],
  },
  "Brand of the Year": {
    image: null,
    nominees: [
      "MODAWRLD",
      "BORNWITHSWAGGG",
      "UTCHMANJUSTICE THE BRAND",
      "SANTOS",
      "BELLEZA",
      "@lines.xyz",
      "Astropulse",
      "@veesluxeandbeauty",
      "IMEL",
      "seylives",
    ],
  },
  "Best Cafeteria": {
    image: null,
    nominees: ["Captain Cook", "Med Caf", "Caf 1", "Caf 2"],
  },
  "Entrepreneur of the Year": {
    image: null,
    nominees: [
      "Kiks signature",
      "@_ballons_and_more",
      "Cakes by Sharun",
      "Chiweteh Clara (Science)",
      "Kuli munch",
      "Variety hub by Ope",
      "Matilda(braidsby_matilda)",
      "Shantel",
      "@the_righteous_collection05",
      "Tee's treats",
    ],
  },
  "Best Lecturer": {
    image: null,
    nominees: [
      "Prof Olusola Olujobi",
      "Pharm Bako",
      "Prof Linus",
      "Barr Utebor",
      "Dr Azeez",
      "Mr Adekoya Adeleke",
      "Mr Laoye",
      "Prof Aweh",
      "Mrs Azazi",
      "Mr Femi",
    ],
  },
  "Rookie of the year": {
    image: null,
    nominees: [
      "Abolaji Adefenwa",
      "Danieszn",
      "Deborah Oyem",
      "Kabirah Adeporo",
      "Ruth Okotie",
      "Tamzy",
      "Obiefule shantel",
    ],
  },
  "Artist of the Year": {
    image: null,
    nominees: [
      "JTXBARZ",
      "Mavoswago",
      "Eggerton",
      "@duskwithdavidiii_",
      "Teemane",
      "Tenthikon",
    ],
  },
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing categories
    await Category.deleteMany({});
    console.log("Cleared existing categories");

    // Build category documents
    const categories = Object.entries(categoriesData).map(
      ([name, data]) => ({
        name,
        slug: slugify(name),
        image: data.image,
        nominees: data.nominees.map((nomineeName) => ({
          name: nomineeName,
          voteCount: 0,
        })),
        isActive: true,
      })
    );

    // Insert all categories
    const inserted = await Category.insertMany(categories);
    console.log(`\n✅ Successfully seeded ${inserted.length} categories:\n`);

    inserted.forEach((cat) => {
      console.log(
        `  📁 ${cat.name} (${cat.nominees.length} nominees) — slug: ${cat.slug}`
      );
    });

    console.log("\n🎉 Database seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
