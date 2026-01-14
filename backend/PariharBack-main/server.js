import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import XLSX from "xlsx";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

/* ================= PATH FIX ================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ================= EXCEL FILE ================= */
const EXCEL_FILE = path.join(__dirname, "feedback.xlsx");
console.log("📄 Excel file path:", EXCEL_FILE);

const app = express();
const PORT = process.env.PORT || 5000;

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("Parihar Backend is running 🚀");
});

/* ================= FEEDBACK API ================= */
app.post("/api/feedback", (req, res) => {
  try {
    const { name, email, rating, message } = req.body;

    if (!name || !email || !rating || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields required"
      });
    }

    let workbook;
    let data = [];

    if (fs.existsSync(EXCEL_FILE)) {
      workbook = XLSX.readFile(EXCEL_FILE);
      const sheet = workbook.Sheets["Feedback"];
      if (sheet) {
        data = XLSX.utils.sheet_to_json(sheet);
      }
    } else {
      workbook = XLSX.utils.book_new();
    }

    data.push({
      Name: name,
      Email: email,
      Rating: rating,
      Message: message,
      Date: new Date().toLocaleString()
    });

    const newSheet = XLSX.utils.json_to_sheet(data);

    if (workbook.SheetNames.includes("Feedback")) {
      workbook.Sheets["Feedback"] = newSheet;
    } else {
      XLSX.utils.book_append_sheet(workbook, newSheet, "Feedback");
    }

    XLSX.writeFile(workbook, EXCEL_FILE);

    return res.status(200).json({
      success: true,
      message: "Feedback saved successfully"
    });

  } catch (error) {
    console.error("Excel Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to save feedback"
    });
  }
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
