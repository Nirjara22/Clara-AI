import axios from "axios";

// Mock PDF data - Replace with actual Google Drive integration
const mockPDFs = {
  physics: {
    id: "1BrRgoxUiE9AEmpM1V59L63jqoDA8X9W8",
    name: "Physics Notes",
    subject: "Physics",
    content: `
Physics - Kinematics:
Kinematics is the branch of mechanics that studies motion without considering forces.

Key equations:
- v = u + at (velocity)
- s = ut + 1/2 at² (displacement)
- v² = u² + 2as (final velocity squared)

Types of motion:
1. Uniform Motion: Constant velocity
2. Uniformly Accelerated Motion: Constant acceleration
3. Projectile Motion: Motion under gravity
    `,
  },
  chemistry: {
    id: "2CsShoxVjF9BFnNn2W70L64jqoDA8X9W8",
    name: "Chemistry Reference",
    subject: "Chemistry",
    content: `
Chemistry - Atomic Structure:
Atoms consist of:
- Nucleus: Protons (positive) and Neutrons (neutral)
- Electron cloud: Electrons (negative)

Key definitions:
- Atomic number (Z) = Number of protons
- Mass number (A) = Protons + Neutrons
- Isotopes: Same atomic number, different mass number

Bohr's Model:
Electrons orbit nucleus in fixed energy levels (shells)
    `,
  },
  mathematics: {
    id: "3DtTipyWkG9CGoOo3X81M75jqoDA8X9W8",
    name: "Math Formulas",
    subject: "Mathematics",
    content: `
Mathematics - Algebra:
Quadratic Equations:
Standard form: ax² + bx + c = 0

Quadratic Formula: x = (-b ± √(b² - 4ac)) / 2a

Discriminant (Δ) = b² - 4ac
- If Δ > 0: Two distinct real roots
- If Δ = 0: One repeated real root
- If Δ < 0: Two complex solutions

Vieta's Formulas:
Sum of roots = -b/a
Product of roots = c/a
    `,
  },
};

// Download PDF from Google Drive
export const downloadPDFFromDrive = async (fileId) => {
  try {
    const downloadUrl = `https://drive.google.com/uc?id=${fileId}&export=pdf`;
    
    const response = await axios.get(downloadUrl, {
      responseType: "arraybuffer",
    });

    return Buffer.from(response.data);
  } catch (error) {
    console.error("Error downloading PDF:", error);
    return null;
  }
};

// Extract text from PDF
export const extractTextFromPDF = async (pdfBuffer) => {
  try {
    // For demo, return mock data
    return "Sample PDF content";
  } catch (error) {
    console.error("Error extracting text:", error);
    return "";
  }
};

// List PDFs from folder
export const listPDFsFromFolder = async (folderId) => {
  try {
    return Object.values(mockPDFs);
  } catch (error) {
    console.error("Error listing PDFs:", error);
    return [];
  }
};

// Search and fetch PDF by subject
export const searchAndFetchPDF = async (subject) => {
  try {
    const key = subject.toLowerCase().substring(0, 3);
    const pdf = mockPDFs[key];

    if (!pdf) {
      console.log(`No PDF found for subject: ${subject}`);
      return null;
    }

    console.log(`Fetching PDF: ${pdf.name}`);

    return {
      id: pdf.id,
      name: pdf.name,
      subject: pdf.subject,
      text: pdf.content,
      driveLink: `https://drive.google.com/uc?id=${pdf.id}&export=download`,
    };
  } catch (error) {
    console.error("Error fetching PDF:", error);
    return null;
  }
};

// Get PDF by name
export const getPDFByName = async (pdfName) => {
  try {
    const pdf = Object.values(mockPDFs).find(
      (p) => p.name.toLowerCase().includes(pdfName.toLowerCase())
    );

    if (!pdf) return null;

    return {
      id: pdf.id,
      name: pdf.name,
      subject: pdf.subject,
      text: pdf.content,
      driveLink: `https://drive.google.com/uc?id=${pdf.id}&export=download`,
    };
  } catch (error) {
    console.error("Error getting PDF:", error);
    return null;
  }
};