import mongoose, { Model } from "mongoose";

export const DEFAULT_BANNER_DATA = {
  heroImage: "/hero2.png",
  heroVideo: "/videos/hero-jewelry.mp4",
  heroTagline: "THE ART OF FINE JEWELRY",
  heroHeadingLine1: "TIMELESS",
  heroHeadingLine2: "ELEGANCE",
  heroButtonText: "DISCOVER COLLECTION",

  editorialLeftImage: "/editorial_left.jpg",
  editorialCenterImage: "/login.jpg",
  editorialRightImage: "/necklace_product.jpg",
  editorialBadgeTitle: "THE ART OF",
  editorialBadgeSubtitle: "GEOMETRY",

  materialGoldImage: "/editorial_left.jpg",
  materialGoldTitle: "HANDCRAFTED JEWELRY",
  materialGoldSubtitle: "Artisan Hand-Finished",
  materialSilverImage: "/earrings_product.jpg",
  materialSilverTitle: "EVERYDAY STATEMENT",
  materialSilverSubtitle: "Tarnish-Resistant Finish",
  materialImitationImage: "/001.jpg",
  materialImitationTitle: "BRIDAL & POLKI",
  materialImitationSubtitle: "Royal Kundan & Heritage",

  fullWidthLookImage: "/THE BEAUTY OF SIMPLICITY.jpg",
  fullWidthLookTitle: "THE BEAUTY OF SIMPLICITY",
  fullWidthLookSubtitle: "A continuous flow of pure radiance.",

  categoryRingsImage: "/ENGAGEMENT RINGS.jpg",
  categoryBraceletsImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
  categoryEarringsImage: "/DIAMOND EARRINGS.jpg",
  categoryNecklacesImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",

  aboutHeroImage: "/editorial_left.jpg",
  aboutStoryImage: "/hero2.png",
  educationDiamondImage: "/product-ring.png",
  contactSalonImage: "/editorial_left.jpg",
};

const bannerSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default_site_visuals", unique: true },
    heroImage: { type: String, default: "/hero2.png" },
    heroVideo: { type: String, default: "/videos/hero-jewelry.mp4" },
    heroTagline: { type: String, default: "THE ART OF FINE JEWELRY" },
    heroHeadingLine1: { type: String, default: "TIMELESS" },
    heroHeadingLine2: { type: String, default: "ELEGANCE" },
    heroButtonText: { type: String, default: "DISCOVER COLLECTION" },
    editorialLeftImage: { type: String, default: "/editorial_left.jpg" },
    editorialCenterImage: { type: String, default: "/login.jpg" },
    editorialRightImage: { type: String, default: "/necklace_product.jpg" },
    editorialBadgeTitle: { type: String, default: "THE ART OF" },
    editorialBadgeSubtitle: { type: String, default: "GEOMETRY" },
    materialGoldImage: { type: String, default: "/editorial_left.jpg" },
    materialGoldTitle: { type: String, default: "HANDCRAFTED JEWELRY" },
    materialGoldSubtitle: { type: String, default: "Artisan Hand-Finished" },
    materialSilverImage: { type: String, default: "/earrings_product.jpg" },
    materialSilverTitle: { type: String, default: "EVERYDAY STATEMENT" },
    materialSilverSubtitle: { type: String, default: "Tarnish-Resistant Finish" },
    materialImitationImage: { type: String, default: "/001.jpg" },
    materialImitationTitle: { type: String, default: "BRIDAL & POLKI" },
    materialImitationSubtitle: { type: String, default: "Royal Kundan & Heritage" },
    fullWidthLookImage: { type: String, default: "/THE BEAUTY OF SIMPLICITY.jpg" },
    fullWidthLookTitle: { type: String, default: "THE BEAUTY OF SIMPLICITY" },
    fullWidthLookSubtitle: { type: String, default: "A continuous flow of pure radiance." },
    categoryRingsImage: { type: String, default: "/ENGAGEMENT RINGS.jpg" },
    categoryBraceletsImage: {
      type: String,
      default: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    },
    categoryEarringsImage: { type: String, default: "/DIAMOND EARRINGS.jpg" },
    categoryNecklacesImage: {
      type: String,
      default: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    },
    aboutHeroImage: { type: String, default: "/editorial_left.jpg" },
    aboutStoryImage: { type: String, default: "/hero2.png" },
    educationDiamondImage: { type: String, default: "/product-ring.png" },
    contactSalonImage: { type: String, default: "/editorial_left.jpg" },
  },
  {
    timestamps: true,
    strict: false,
  }
);

const Banner: Model<any> =
  mongoose.models.Banner || mongoose.model("Banner", bannerSchema);

export default Banner;
