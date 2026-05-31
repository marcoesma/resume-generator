import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { jsPDF } from "jspdf";

const safeName = (value: string) =>
  value
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export async function POST(req: Request) {
  try {
    const { resumeData, isCoverLetter } = await req.json();

    if (!resumeData) {
      return NextResponse.json({ error: "Missing resume data" }, { status: 400 });
    }

    const fullName = safeName(resumeData.basics.full_name || "Unknown");
    const companyName = safeName(
      resumeData.meta?.target_company ||
      resumeData.coverletter?.job?.company ||
      "Unknown Company"
    );

    const baseFolder = path.join("D:", "Applied_resumes");
    const fullNameFolder = path.join(baseFolder, fullName);
    const companyFolder = path.join(fullNameFolder, companyName);

    fs.mkdirSync(companyFolder, { recursive: true });

    const fileName = isCoverLetter
      ? `${fullName}_cover_letter.pdf`
      : `${fullName}_resume.pdf`;

    const filePath = path.join(companyFolder, fileName);

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 15;
    const maxWidth = pageWidth - margin * 2;

    let y = margin;

    const addPageIfNeeded = (height = 8) => {
      if (y + height > pageHeight - margin) {
        pdf.addPage();
        y = margin;
      }
    };

    const addText = (
      text: string,
      fontSize = 10,
      isBold = false,
      color: [number, number, number] = [0, 0, 0],
      spacing = 6
    ) => {
      pdf.setFontSize(fontSize);
      pdf.setTextColor(color[0], color[1], color[2]);
      pdf.setFont("helvetica", isBold ? "bold" : "normal");

      const lines = pdf.splitTextToSize(text || "", maxWidth);

      lines.forEach((line: string) => {
        addPageIfNeeded(spacing);
        pdf.text(line, margin, y);
        y += spacing;
      });
    };

    const addBulletText = (text: string, fontSize = 9.5, spacing = 5.5) => {
      pdf.setFontSize(fontSize);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont("helvetica", "normal");

      const bulletX = margin;
      const textX = margin + 5;
      const lines = pdf.splitTextToSize(text || "", maxWidth - 5);

      addPageIfNeeded(spacing);

      pdf.text("–", bulletX, y);
      pdf.text(lines[0], textX, y);
      y += spacing;

      lines.slice(1).forEach((line: string) => {
        addPageIfNeeded(spacing);
        pdf.text(line, textX, y);
        y += spacing;
      });
    };

    const addSectionTitle = (title: string) => {
      y += 5;
      addPageIfNeeded(10);

      pdf.setFontSize(13);
      pdf.setTextColor(49, 95, 155);
      pdf.setFont("helvetica", "bold");
      pdf.text(title, margin, y);

      y += 8;
    };

    const formatDate = (dateStr: string | null, isCurrent?: boolean): string => {
      if (isCurrent || !dateStr) return "Present";

      const [year, month] = dateStr.split("-");
      const date = new Date(parseInt(year), parseInt(month) - 1);

      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    };

    if (isCoverLetter && resumeData.coverletter) {
      addText(resumeData.basics.full_name, 18, false, [23, 59, 102], 8);
      addText(resumeData.basics.email, 10, false, [0, 0, 0], 6);
      addText(resumeData.basics.phone, 10, false, [0, 0, 0], 6);

      y += 8;

      addText(resumeData.coverletter.content, 10, false, [0, 0, 0], 6);
    } else {
      addText(resumeData.basics.full_name, 20, false, [23, 59, 102], 9);
      addText(resumeData.basics.headline, 11, true, [0, 0, 0], 6);

      addText(
        `${resumeData.basics.location.city}, ${resumeData.basics.location.country} | ${resumeData.basics.email} | ${resumeData.basics.linkedin}`,
        9,
        false,
        [0, 0, 0],
        5
      );

      addSectionTitle("Professional Summary");
      addText(resumeData.basics.summary, 10, false, [0, 0, 0], 6);

      addSectionTitle("Technical Skills");
      resumeData.skills.forEach((skillGroup: any) => {
        addText(
          `${skillGroup.category}: ${skillGroup.items.join(", ")}`,
          10,
          false,
          [0, 0, 0],
          6
        );
        y += 2;
      });

      addSectionTitle("Professional Experience");
      resumeData.experience.forEach((exp: any) => {
        addPageIfNeeded(20);

        addText(exp.position, 11, true, [0, 0, 0], 6);

        addText(
          `${exp.company} — ${exp.location} | ${formatDate(exp.start_date)} - ${formatDate(
            exp.end_date,
            exp.is_current
          )}`,
          10,
          false,
          [0, 0, 0],
          6
        );

        exp.highlights.forEach((highlight: string) => {
          addBulletText(highlight, 9.5, 5.5);
        });

        y += 4;
      });

      addSectionTitle("Education");
      resumeData.education.forEach((edu: any) => {
        addText(`${edu.degree} in ${edu.field_of_study}`, 10, true, [0, 0, 0], 6);

        addText(
          `${edu.institution} | ${formatDate(edu.start_date)} - ${formatDate(edu.end_date)}`,
          10,
          false,
          [0, 0, 0],
          6
        );

        y += 3;
      });

      if (resumeData.certifications && resumeData.certifications.length > 0) {
        addSectionTitle("Certifications");

        resumeData.certifications.forEach((cert: any) => {
          addText(
            `${cert.name} — ${cert.issuer} (${cert.date})`,
            10,
            false,
            [0, 0, 0],
            6
          );
        });
      }
    }

    const pdfBuffer = Buffer.from(pdf.output("arraybuffer"));
    fs.writeFileSync(filePath, pdfBuffer);

    return NextResponse.json({
      success: true,
      filePath,
    });
  } catch (error) {
    console.error("Save PDF error:", error);

    return NextResponse.json(
      { error: "Failed to save PDF" },
      { status: 500 }
    );
  }
}