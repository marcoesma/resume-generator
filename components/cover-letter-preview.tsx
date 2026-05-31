"use client";

import type { ResumeDraft } from "@/lib/types";

interface CoverLetterPreviewProps {
  data: ResumeDraft;
}

export function CoverLetterPreview({ data }: CoverLetterPreviewProps) {
  const { coverletter } = data;

  // Split content by newlines to preserve formatting
  const paragraphs = coverletter.content.split("\n").filter(p => p.trim());

  // Format date from ISO or application date
  const formatDate = (): string => {
    const dateStr = data.meta?.application_date || coverletter.meta?.created_at;
    if (dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    }
    return new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  return (
    <div id="cover-letter-preview" className="font-sans bg-white text-gray-900 p-8 max-w-[210mm] mx-auto shadow-lg">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{coverletter.applicant.full_name}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-2">
          <span>{coverletter.applicant.email}</span>
          <span>{coverletter.applicant.phone}</span>
          <span>{coverletter.applicant.location}</span>
        </div>
      </header>

      {/* Date */}
      <p className="text-sm text-gray-600 mb-6">{formatDate()}</p>

      {/* Job Info */}
      {coverletter.job && (
        <div className="mb-4">
          <p className="text-sm text-gray-700 font-medium">
            Application for {coverletter.job.position} Position
          </p>
          <p className="text-sm text-gray-600">{coverletter.job.company}</p>
        </div>
      )}

      {/* Content */}
      <div className="space-y-4 text-sm leading-relaxed text-gray-700">
        {paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
