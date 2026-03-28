const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

// Import models
const Service = require("../models/Service");
const Portfolio = require("../models/Portfolio");
const Contact = require("../models/Contact");
const HeroContent = require("../models/HeroContent");
const WhyChooseUs = require("../models/WhyChooseUs");
const Admin = require("../models/Admin");
const BookingSlot = require("../models/Booking");
const Message = require("../models/Message");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/piksora";

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await Service.deleteMany({});
    await Portfolio.deleteMany({});
    await Contact.deleteMany({});
    await HeroContent.deleteMany({});
    await WhyChooseUs.deleteMany({});
    await Admin.deleteMany({});
    await BookingSlot.deleteMany({});
    await Message.deleteMany({});

    console.log("Cleared existing data...");

    // Seed Services with INR prices
    const services = await Service.insertMany([
      {
        title: "Brand Strategy",
        description: "Comprehensive brand development that positions your business as an industry leader.",
        icon: "star",
        features: ["Brand Identity Design", "Market Research", "Competitor Analysis", "Brand Guidelines"],
        priceInINR: 25000,
        priceDisplay: "₹25,000",
        category: "Branding",
        order: 1,
        isActive: true
      },
      {
        title: "Digital Marketing",
        description: "Data-driven campaigns that maximize ROI and accelerate your growth.",
        icon: "chart",
        features: ["SEO Optimization", "PPC Campaigns", "Social Media Marketing", "Analytics & Reporting"],
        priceInINR: 15000,
        priceDisplay: "₹15,000/mo",
        category: "Marketing",
        order: 2,
        isActive: true
      },
      {
        title: "Web Development",
        description: "Custom websites and applications built with cutting-edge technology.",
        icon: "code",
        features: ["Responsive Design", "E-commerce Solutions", "CMS Development", "Performance Optimization"],
        priceInINR: 50000,
        priceDisplay: "₹50,000",
        category: "Development",
        order: 3,
        isActive: true
      },
      {
        title: "Content Creation",
        description: "Compelling content that tells your story and engages your audience.",
        icon: "palette",
        features: ["Copywriting", "Video Production", "Photography", "Graphic Design"],
        priceInINR: 8000,
        priceDisplay: "₹8,000",
        category: "Content",
        order: 4,
        isActive: true
      },
      {
        title: "Social Media Management",
        description: "Strategic social presence that builds community and drives engagement.",
        icon: "bullhorn",
        features: ["Content Calendar", "Community Management", "Influencer Partnerships", "Paid Social"],
        priceInINR: 12000,
        priceDisplay: "₹12,000/mo",
        category: "Marketing",
        order: 5,
        isActive: true
      },
      {
        title: "Growth Consulting",
        description: "Expert guidance to scale your business and achieve sustainable growth.",
        icon: "rocket",
        features: ["Business Strategy", "Market Expansion", "Revenue Optimization", "Team Training"],
        priceInINR: 0,
        priceDisplay: "Custom Pricing",
        category: "Consulting",
        order: 6,
        isActive: true
      }
    ]);
    console.log(`Created ${services.length} services`);

    // Seed Portfolio
    const portfolio = await Portfolio.insertMany([
      {
        title: "Luxe Fashion Brand",
        description: "Complete rebrand and digital marketing campaign for a premium fashion label.",
        category: "Branding",
        client: "Luxe Fashion Co.",
        results: ["300% increase in brand awareness", "150% growth in social following"],
        technologies: ["Photoshop", "Illustrator", "Social Media"],
        isActive: true,
        featured: true
      },
      {
        title: "TechStart Platform",
        description: "Full-stack web application development for a SaaS startup.",
        category: "Development",
        client: "TechStart Inc.",
        results: ["50,000+ active users", "$2M in Series A funding"],
        technologies: ["React", "Node.js", "MongoDB"],
        isActive: true,
        featured: true
      },
      {
        title: "GreenLife Campaign",
        description: "Multi-channel marketing campaign for eco-friendly products.",
        category: "Marketing",
        client: "GreenLife Products",
        results: ["400% ROI on ad spend", "25% conversion rate increase"],
        technologies: ["Google Ads", "Facebook Ads", "Analytics"],
        isActive: true,
        featured: true
      },
      {
        title: "Artisan Restaurant",
        description: "Brand identity and website design for a Michelin-starred restaurant.",
        category: "Branding",
        client: "Artisan Kitchen",
        results: ["Featured in Vogue", "Bookings up 200%"],
        technologies: ["Figma", "WordPress", "Photography"],
        isActive: true
      },
      {
        title: "FitPro App",
        description: "Mobile app design and marketing for a fitness platform.",
        category: "Development",
        client: "FitPro Health",
        results: ["1M+ downloads", "4.8 star rating"],
        technologies: ["React Native", "Firebase", "UX Design"],
        isActive: true
      },
      {
        title: "EcoDrive Motors",
        description: "Launch campaign for an electric vehicle brand.",
        category: "Marketing",
        client: "EcoDrive",
        results: ["10,000 pre-orders", "National media coverage"],
        technologies: ["Video Production", "PR", "Digital Marketing"],
        isActive: true
      }
    ]);
    console.log(`Created ${portfolio.length} portfolio items`);

    // Seed Contact
    const contact = await Contact.create({
      whatsapp: "+91 98765 43210",
      instagram: "@piksora",
      email: "hello@piksora.com",
      address: "123 Creative Street, Design District, Mumbai 400001",
      workingHours: "Mon - Fri: 9AM - 6PM",
      facebook: "https://facebook.com/piksora",
      twitter: "https://twitter.com/piksora",
      linkedin: "https://linkedin.com/company/piksora"
    });
    console.log("Created contact info");

    // Seed Hero Content
    const hero = await HeroContent.create({
      title: "Elevate Your Brand",
      subtitle: "PIKSORA",
      description: "We craft premium digital experiences that captivate audiences, drive conversions, and establish brands as industry leaders.",
      ctaText: "Start Your Journey",
      ctaLink: "#contact",
      secondaryCtaText: "View Our Work",
      secondaryCtaLink: "#portfolio"
    });
    console.log("Created hero content");

    // Seed Why Choose Us
    const whyUs = await WhyChooseUs.create({
      title: "Why Choose PIKSORA?",
      subtitle: "We don't just build brands — we build legacies.",
      features: [
        {
          title: "Award-Winning Team",
          description: "Our experts have won 50+ industry awards for exceptional creative work.",
          icon: "trophy",
          order: 1
        },
        {
          title: "Client-First Approach",
          description: "Every strategy is tailored to your unique goals and challenges.",
          icon: "users",
          order: 2
        },
        {
          title: "Innovative Solutions",
          description: "We leverage cutting-edge technology to deliver ahead of the curve.",
          icon: "lightbulb",
          order: 3
        },
        {
          title: "24/7 Support",
          description: "Round-the-clock dedicated support to ensure your success.",
          icon: "clock",
          order: 4
        }
      ],
      stats: [
        { number: "500+", label: "Projects Completed", suffix: "+" },
        { number: "98%", label: "Client Retention", suffix: "%" },
        { number: "50+", label: "Industry Awards", suffix: "+" },
        { number: "10+", label: "Years Experience", suffix: "+" }
      ],
      testimonial: {
        text: "PIKSORA transformed our brand completely. Their attention to detail and strategic thinking is unmatched.",
        author: "Sarah Johnson",
        role: "CEO, TechStart Inc."
      }
    });
    console.log("Created why choose us content");

    // Seed Admin
    const admin = await Admin.create({
      username: "admin",
      email: "admin@piksora.com",
      password: "admin123",
      role: "admin"
    });
    console.log("Created admin user (admin@piksora.com / admin123)");

    // Seed Booking Slots for next 7 days
    const slots = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date();
      date.setDate(date.getDate() + d);
      date.setHours(0, 0, 0, 0);

      for (let hour = 9; hour < 17; hour++) {
        slots.push({
          date: date,
          startTime: `${hour.toString().padStart(2, '0')}:00`,
          endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
          isAvailable: true,
          status: 'available'
        });
      }
    }
    const bookingSlots = await BookingSlot.insertMany(slots);
    console.log(`Created ${bookingSlots.length} booking slots`);

    // Seed sample messages
    const messages = await Message.insertMany([
      {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        phone: "+91 98765 43210",
        subject: "Website Development Inquiry",
        message: "Hi, I'm interested in getting a website developed for my business. Can we schedule a call to discuss?",
        status: "unread"
      },
      {
        name: "Priya Patel",
        email: "priya@example.com",
        phone: "+91 87654 32109",
        subject: "Brand Strategy Consultation",
        message: "Looking for a comprehensive brand strategy for my startup. What packages do you offer?",
        status: "read"
      }
    ]);
    console.log(`Created ${messages.length} sample messages`);

    console.log("\n✅ Database seeded successfully!");
    console.log("\nLogin credentials:");
    console.log("Email: admin@piksora.com");
    console.log("Password: admin123");
    console.log("\nService prices are now in INR (₹)");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedData();