import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import { connectToDatabase } from "./src/lib/mongodb";
import { Lead } from "./src/models/Lead";
import { Service } from "./src/models/Service";
import { Gallery } from "./src/models/Gallery";
import { Offer } from "./src/models/Offer";
import cloudinary from 'cloudinary';
import multer from 'multer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "elite_build_secret_2024";

// Configure Cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Middleware to verify JWT
const verifyToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });
  
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
};

// Mock user database
const USERS = [
  { id: "1", email: "admin@elitebuild.com", password: "adminpassword", role: "admin" },
  { id: "2", email: "staff@elitebuild.com", password: "staffpassword", role: "staff" },
];

async function startServer() {
  await connectToDatabase();
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.post("/api/book", async (req, res) => {
    const { name, phone, service, message } = req.body;

    try {
      // 1. Save to MongoDB
      const newLead = new Lead({
        name,
        phone,
        service,
        message,
        status: "new"
      });
      await newLead.save();

      // 2. Send to Google Forms (if configured)
      const googleFormUrl = process.env.GOOGLE_FORM_URL;
      if (googleFormUrl) {
        try {
          // Mapping fields to entry IDs (demo IDs: 123, 456, 789, 000)
          // In production, user should set these in .env
          const formBody = new URLSearchParams();
          formBody.append(process.env.GOOGLE_ENTRY_NAME || "entry.12345", name);
          formBody.append(process.env.GOOGLE_ENTRY_PHONE || "entry.67890", phone);
          formBody.append(process.env.GOOGLE_ENTRY_SERVICE || "entry.11121", service);
          formBody.append(process.env.GOOGLE_ENTRY_MESSAGE || "entry.31415", message);

          await fetch(googleFormUrl, {
            method: "POST",
            mode: "no-cors", // Google Forms requires no-cors for this to work perfectly
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: formBody,
          });
          console.log("Data forwarded to Google Forms");
        } catch (gErr) {
          console.error("Failed to post to Google Forms:", gErr);
          // We don't fail the whole request if Google Forms fails
        }
      }

      res.status(201).json({ success: true, message: "Booking received and saved!" });
    } catch (error) {
      console.error("Booking error:", error);
      res.status(500).json({ success: false, message: "Failed to process booking." });
    }
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log(`New lead from ${name} (${email}): ${message}`);
    res.json({ success: true, message: "Request received" });
  });

  // JWT Login Route
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    
    const user = USERS.find(u => u.email === email && u.password === password);
    
    if (user) {
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "8h" }
      );
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ success: true, token, user: userWithoutPassword });
    } else {
      res.status(401).json({ success: false, message: "Invalid email or password" });
    }
  });

  // Seed services if empty
  const seedServices = async () => {
    try {
      const count = await (Service as any).countDocuments();
      if (count === 0) {
        console.log("Seeding services database...");
        const servicesToSeed = [
          {
            slug: "civil-construction",
            title: "Roofing & Civil Construction",
            tagline: "Foundation to Summit",
            desc: "Complete structural engineering and high-durability roofing solutions for all property types.",
            image: "https://images.unsplash.com/photo-1635424710928-0544e8bc1294?q=80&w=2070&auto=format&fit=crop",
            iconName: "HardHat",
            details: ["Industrial Roofing", "Steel Framing", "Concrete Foundations", "Leak Detection"]
          },
          {
            slug: "plumbing",
            title: "Master Plumbing Systems",
            tagline: "Infrastructure Integrity",
            desc: "Industrial-grade plumbing and drainage systems designed for high-capacity use.",
            image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?q=80&w=2070&auto=format&fit=crop",
            iconName: "Droplets",
            details: ["Stormwater Mgmt", "Water Heating", "Piping Systems", "Emergency Repairs"]
          },
          {
            slug: "painting",
            title: "Precision Painting",
            tagline: "Aesthetic Perfection",
            desc: "Exquisite interior and exterior painting using premium materials and master techniques.",
            image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop",
            iconName: "Paintbrush",
            details: ["Interior Finishing", "Exterior Coatings", "Texture Design", "Protective Sealing"]
          },
          {
            slug: "kitchen-bathroom",
            title: "Kitchen & Bath Setup",
            tagline: "Bespoke Personal Spaces",
            desc: "Complete renovations and precision repairs for your most critical home environments.",
            image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
            iconName: "Utensils",
            details: ["Custom Cabinetry", "Master Tiling", "Fixture Installation", "Space Optimization"]
          },
          {
            slug: "waterproofing",
            title: "Advanced Waterproofing",
            tagline: "Lifetime Moisture Protection",
            desc: "Cutting-edge waterproofing techniques to protect your structure's longevity.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
            iconName: "Waves",
            details: ["Basement Tanking", "Deck Sealing", "Efflorescence Control", "Drainage Systems"]
          },
          {
            slug: "architectural-planning",
            title: "Architectural Planning",
            tagline: "Design & Blueprinting",
            desc: "Precise CAD modeling and aesthetic design strategies that push the boundaries of modern architecture.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
            iconName: "PencilRuler",
            details: ["3D Rendering", "Structural Analysis", "Regulatory Compliance", "BIM Modeling"]
          }
        ];
        await (Service as any).insertMany(servicesToSeed);
        console.log("Services seeded successfully.");
      }
    } catch (err) {
      console.error("Failed to seed services:", err);
    }
  };

  await seedServices();

  // Services CRUD
  app.get("/api/services", async (req, res) => {
    try {
      const services = await (Service as any).find().sort({ createdAt: -1 });
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.get("/api/services/:slug", async (req, res) => {
    try {
      const service = await (Service as any).findOne({ slug: req.params.slug });
      if (!service) return res.status(404).json({ error: "Service not found" });
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service detail" });
    }
  });

  app.post("/api/services", verifyToken, async (req, res) => {
    try {
      const service = new (Service as any)(req.body);
      await service.save();
      res.status(201).json(service);
    } catch (error) {
      res.status(500).json({ error: "Failed to create service" });
    }
  });

  app.put("/api/services/:id", verifyToken, async (req, res) => {
    try {
      const service = await (Service as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: "Failed to update service" });
    }
  });

  app.delete("/api/services/:id", verifyToken, async (req, res) => {
    try {
      await (Service as any).findByIdAndDelete(req.params.id);
      res.json({ message: "Service deleted" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete service" });
    }
  });

  // Gallery CRUD
  app.get("/api/gallery", async (req, res) => {
    try {
      const items = await (Gallery as any).find().sort({ createdAt: -1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gallery" });
    }
  });

  app.post("/api/gallery", verifyToken, async (req, res) => {
    try {
      const item = new (Gallery as any)(req.body);
      await item.save();
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to upload to gallery" });
    }
  });

  app.delete("/api/gallery/:id", verifyToken, async (req, res) => {
    try {
      await (Gallery as any).findByIdAndDelete(req.params.id);
      res.json({ message: "Gallery item deleted" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete gallery item" });
    }
  });

  // Offers CRUD
  app.get("/api/offers", async (req, res) => {
    try {
      const offers = await (Offer as any).find({ isActive: true }).sort({ createdAt: -1 });
      res.json(offers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch offers" });
    }
  });

  app.post("/api/offers", verifyToken, async (req, res) => {
    try {
      const { title, discount, expiryDate } = req.body;
      if (!title || !discount || !expiryDate) {
        return res.status(400).json({ error: "Missing required fields: title, discount, and expiryDate are required." });
      }
      
      console.log("Creating offer with data:", req.body);
      const offer = new (Offer as any)(req.body);
      await offer.save();
      console.log("Offer created successfully:", offer._id);
      res.status(201).json(offer);
    } catch (error) {
      console.error("Failed to create offer:", error);
      res.status(500).json({ error: "Failed to create offer. Database error: " + (error instanceof Error ? error.message : String(error)) });
    }
  });

  app.delete("/api/offers/:id", verifyToken, async (req, res) => {
    try {
      await (Offer as any).findByIdAndDelete(req.params.id);
      res.json({ message: "Offer deleted" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete offer" });
    }
  });

  app.put("/api/offers/:id", verifyToken, async (req, res) => {
    try {
      const offer = await (Offer as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(offer);
    } catch (error) {
      res.status(500).json({ error: "Failed to update offer" });
    }
  });

  // Leads (Contact Support)
  app.get("/api/leads", verifyToken, async (req, res) => {
    try {
      const leads = await (Lead as any).find().sort({ createdAt: -1 });
      res.json(leads);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  // Protected route example
  app.get("/api/admin/dashboard-stats", verifyToken, async (req: any, res) => {
    try {
      const [serviceCount, leadCount, galleryCount] = await Promise.all([
        (Service as any).countDocuments(),
        (Lead as any).countDocuments(),
        (Gallery as any).countDocuments()
      ]);
      
      res.json({ 
        stats: {
          activeProjects: serviceCount,
          pendingQuotes: leadCount,
          totalRevenue: "$4.2M",
          staffOnSite: galleryCount
        },
        user: req.user
      });
    } catch (err) {
      res.status(500).json({ message: "Error fetching stats" });
    }
  });

  // Image Upload Endpoints
  app.post("/api/upload", verifyToken, upload.single('image'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Upload to Cloudinary
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.v2.uploader.upload_stream(
          {
            folder: 'elite-build',
            transformation: [
              { width: 1200, height: 800, crop: 'limit' },
              { quality: 'auto' }
            ]
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(req.file.buffer);
      });

      res.json({ 
        success: true, 
        url: (result as any).secure_url,
        public_id: (result as any).public_id
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  // Multiple image upload for gallery
  app.post("/api/upload/gallery", verifyToken, upload.fields([
    { name: 'beforeImage', maxCount: 1 },
    { name: 'afterImage', maxCount: 1 }
  ]), async (req: any, res) => {
    try {
      if (!req.files || !req.files.beforeImage || !req.files.afterImage) {
        return res.status(400).json({ error: "Both before and after images are required" });
      }

      const uploadPromises = [
        new Promise((resolve, reject) => {
          const uploadStream = cloudinary.v2.uploader.upload_stream(
            { folder: 'elite-build/gallery' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          uploadStream.end(req.files.beforeImage[0].buffer);
        }),
        new Promise((resolve, reject) => {
          const uploadStream = cloudinary.v2.uploader.upload_stream(
            { folder: 'elite-build/gallery' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          uploadStream.end(req.files.afterImage[0].buffer);
        })
      ];

      const [beforeResult, afterResult] = await Promise.all(uploadPromises);

      res.json({
        success: true,
        beforeImage: (beforeResult as any).secure_url,
        afterImage: (afterResult as any).secure_url
      });
    } catch (error) {
      console.error('Gallery upload error:', error);
      res.status(500).json({ error: "Failed to upload gallery images" });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Elite Build Server running on http://localhost:${PORT}`);
  });
}

startServer();
