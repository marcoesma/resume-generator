"use client";

import { useState, useCallback } from "react";
import type { ResumeDraft, TemplateType } from "@/lib/types";
import { validateResumeJSON, sampleResumeData } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ResumePreview } from "@/components/resume-preview";
import { CoverLetterPreview } from "@/components/cover-letter-preview";
import { TemplateSelector } from "@/components/template-selector";
import {
  FileText,
  Download,
  AlertCircle,
  CheckCircle2,
  Trash2,
  FileJson,
} from "lucide-react";

const placeholderText = `{
  "code": "YOUR_VALIDATION_CODE",
  "meta": {
    "target_company": "",
    "application_date": "YYYY-MM-DD",
    "validation": { ... }
  },
  "basics": {
    "full_name": "",
    "headline": "",
    "email": "",
    "phone": "",
    "location": {
      "city": "",
      "state": "",
      "country": ""
    },
    "linkedin": "",
    "summary": ""
  },
  "skills": [
    { "category": "", "items": [] }
  ],
  "experience": [
    {
      "company": "",
      "position": "",
      "location": "",
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM or null",
      "is_current": false,
      "highlights": []
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field_of_study": "",
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM"
    }
  ],
  "certifications": [
    { "name": "", "issuer": "", "date": "" }
  ],
  "coverletter": {
    "meta": { ... },
    "job": { "company": "", "position": "" },
    "applicant": { "full_name": "", "email": "", "phone": "", "location": "" },
    "content": ""
  }
}`;

export function ResumeGenerator() {
  const [jsonInput, setJsonInput] = useState("");
  const [validationStatus, setValidationStatus] = useState<
    "idle" | "valid" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [resumeData, setResumeData] = useState<ResumeDraft | null>(null);
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateType>("modern");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleGenerate = useCallback(() => {
    const result = validateResumeJSON(jsonInput);

    if (result.isValid && result.data) {
      setValidationStatus("valid");
      setResumeData(result.data);
      setErrorMessage("");
    } else {
      setValidationStatus("error");
      setErrorMessage(result.error || "Unknown validation error");
      setResumeData(null);
    }
  }, [jsonInput]);

  const handleClear = useCallback(() => {
    setJsonInput("");
    setValidationStatus("idle");
    setErrorMessage("");
    setResumeData(null);
  }, []);

  const handleUseSample = useCallback(() => {
    setJsonInput(JSON.stringify(sampleResumeData, null, 2));
    setValidationStatus("idle");
    setErrorMessage("");
    setResumeData(null);
  }, []);

  const savePdfToFolder = useCallback(
    async (isCoverLetter: boolean) => {
      if (!resumeData) return;

      setIsGeneratingPDF(true);

      try {
        const response = await fetch("/api/save-pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeData,
            isCoverLetter,
            template: selectedTemplate,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to save PDF");
        }

        alert(
          `${
            isCoverLetter ? "Cover letter" : "Resume"
          } saved successfully:\n${result.filePath}`
        );
      } catch (error) {
        console.error("PDF save error:", error);
        alert(
          `${
            isCoverLetter ? "Cover letter" : "Resume"
          } PDF save failed. Please check console.`
        );
      } finally {
        setIsGeneratingPDF(false);
      }
    },
    [resumeData, selectedTemplate]
  );

  const handleDownloadResume = useCallback(async () => {
    await savePdfToFolder(false);
  }, [savePdfToFolder]);

  const handleDownloadCoverLetter = useCallback(async () => {
    await savePdfToFolder(true);
  }, [savePdfToFolder]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileJson className="w-5 h-5" />
            JSON Input
          </CardTitle>
          <CardDescription>
            Copy your GPT-generated JSON resume draft and paste it here.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            value={jsonInput}
            onChange={(e) => {
              setJsonInput(e.target.value);
              setValidationStatus("idle");
            }}
            placeholder={placeholderText}
            className="min-h-[300px] font-mono text-sm"
          />

          {validationStatus === "valid" && (
            <Alert className="border-green-500/50 bg-green-500/10">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <AlertTitle className="text-green-500">Valid JSON</AlertTitle>
              <AlertDescription className="text-green-500/80">
                Your resume has been validated successfully.
              </AlertDescription>
            </Alert>
          )}

          {validationStatus === "error" && (
            <Alert variant="destructive">
              <AlertCircle className="w-4 h-4" />
              <AlertTitle>Validation Error</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <div className="flex flex-wrap gap-3">
            <Button onClick={handleGenerate} className="flex-1 sm:flex-none">
              <FileText className="w-4 h-4 mr-2" />
              Generate Resume
            </Button>

            <Button variant="outline" onClick={handleClear}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear
            </Button>

            <Button variant="secondary" onClick={handleUseSample}>
              <FileJson className="w-4 h-4 mr-2" />
              Use Sample Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {resumeData && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle>Preview</CardTitle>
                <CardDescription>
                  Review your resume and cover letter before saving.
                </CardDescription>
              </div>

              <Badge
                variant="outline"
                className="border-green-500/50 text-green-500"
              >
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Validated
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div>
              <h3 className="text-sm font-medium mb-3">Choose Template</h3>
              <TemplateSelector
                selected={selectedTemplate}
                onSelect={setSelectedTemplate}
              />
            </div>

            <Tabs defaultValue="resume" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="resume">Resume</TabsTrigger>
                <TabsTrigger value="cover-letter">Cover Letter</TabsTrigger>
              </TabsList>

              <TabsContent value="resume" className="mt-4">
                <div className="border rounded-lg overflow-hidden bg-muted/30">
                  <div className="overflow-auto max-h-[800px]">
                    <ResumePreview
                      data={resumeData}
                      template={selectedTemplate}
                    />
                  </div>
                </div>

                <Button
                  onClick={handleDownloadResume}
                  className="w-full mt-4"
                  disabled={isGeneratingPDF}
                >
                  <Download className="w-4 h-4 mr-2" />
                  {isGeneratingPDF ? "Saving PDF..." : "Save Resume PDF"}
                </Button>
              </TabsContent>

              <TabsContent value="cover-letter" className="mt-4">
                <div className="border rounded-lg overflow-hidden bg-muted/30">
                  <div className="overflow-auto max-h-[800px]">
                    <CoverLetterPreview data={resumeData} />
                  </div>
                </div>

                <Button
                  onClick={handleDownloadCoverLetter}
                  className="w-full mt-4"
                  disabled={isGeneratingPDF}
                >
                  <Download className="w-4 h-4 mr-2" />
                  {isGeneratingPDF
                    ? "Saving PDF..."
                    : "Save Cover Letter PDF"}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {!resumeData && validationStatus !== "error" && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="w-12 h-12 text-muted-foreground/50 mb-4" />

            <h3 className="text-lg font-medium text-muted-foreground">
              No Resume Generated Yet
            </h3>

            <p className="text-sm text-muted-foreground/70 mt-1 max-w-md">
              Paste your GPT-generated JSON resume above and click
              &quot;Generate Resume&quot; to preview and save your professional
              PDF.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}