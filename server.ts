import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(bodyParser.json());

  // Email Route
  app.post("/api/send-email", async (req, res) => {
    const { name, businessName, phone, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Lazy load transporter

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return res.status(500).json({ error: "Server configuration error: Email setup Incomplete. Please check Secrets." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"AB Web Studio Leads" <${process.env.EMAIL_USER}>`,
      to: "abwebstudio354@gmail.com",
      subject: `New Lead: ${businessName || name}`,
      text: `
        Name: ${name}
        Business: ${businessName || "N/A"}
        Phone: ${phone}
        Message: ${message || "No message provided."}
      `,
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log("Email sent successfully. Info:", info.response);
      res.json({ success: true, message: "Email sent successfully" });
    } catch (error) {
      console.error("Critical Email Error:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
