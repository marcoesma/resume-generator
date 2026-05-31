"use client";

import type { TemplateType } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface TemplateSelectorProps {
  selected: TemplateType;
  onSelect: (template: TemplateType) => void;
}

const templates: { id: TemplateType; name: string; description: string }[] = [
  {
    id: "modern",
    name: "Origin",
    description: "Original resume style",
  },
  {
    id: "style1",
    name: "Style 1",
    description: "Simple black-and-white layout",
  },
  {
    id: "style2",
    name: "Style 2",
    description: "Professional gray header layout",
  },
  {
    id: "style3",
    name: "Style 3",
    description: "Compact two-column layout",
  },
];

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={cn(
            "cursor-pointer transition-all duration-200 hover:border-primary/50",
            selected === template.id
              ? "border-primary ring-2 ring-primary/20"
              : "border-border"
          )}
          onClick={() => onSelect(template.id)}
        >
          <CardContent className="p-3 relative">
            {selected === template.id && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-primary-foreground" />
              </div>
            )}

            <div className="text-center">
              <h3 className="font-medium text-sm">{template.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {template.description}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}