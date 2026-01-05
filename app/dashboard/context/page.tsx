"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function ContextPage() {
  const [systemPrompt, setSystemPrompt] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [linkedinText, setLinkedinText] = useState('');
  const [summmary, setSummary] = useState('');

  const fetchContext = async () => {
    setIsChanged(false);
    const { data, error } = await supabase
      .from("system_prompts")
      .select("*")
      .order("id", { ascending: true });
    console.log(data);
    if (error) console.error(error);
    else if (data) {
      for (const prompt of data) {
        if (prompt.type === "system") {
          setSystemPrompt(prompt.content);
        } else if (prompt.type === "resume") {
          setResumeText(prompt.content);
        } else if (prompt.type === "linkedin") {
          setLinkedinText(prompt.content);
        } else if (prompt.type === "summary") {
          setSummary(prompt.content);
        }
      }
    }
  };

  useEffect(() => {
    fetchContext();
  }, []);

  const [isChanged, setIsChanged] = useState(false);
  const [originalSystemPrompt, setOriginalSystemPrompt] = useState(systemPrompt);
  const [originalResumeText, setOriginalResumeText] = useState(resumeText);
  const [originalLinkedinText, setOriginalLinkedinText] = useState(linkedinText);
  const [originalSummary, setOriginalSummary] = useState(summmary);
  const handleEdit = () => {
    setIsChanged(true);
  };

  const handleSave = async () => {
    const { data, error } = await supabase
      .from("system_prompts")
      .upsert(
        [
          { type: "system", content: systemPrompt },
          { type: "resume", content: resumeText },
          { type: "linkedin", content: linkedinText },
          { type: "summary", content: summmary },
        ],
        { onConflict: "type" } // use 'type' as the conflict column
      );

    if (error) console.error(error);
    else fetchContext();
  };

  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null; // or a spinner

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Grid layout for desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* System Prompt */}
        <Card className="w-full flex flex-col max-h-[600px]">
          <CardHeader>
            <CardTitle>System Prompt</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[200px]">
            <ScrollArea className="h-full">
              <Textarea
                value={systemPrompt}
                onChange={(e) => {
                  if (e.target.value !== originalSystemPrompt) {
                    setSystemPrompt(e.target.value);
                    setIsChanged(true);
                  } else {
                    setIsChanged(false);
                    setSystemPrompt(originalSystemPrompt);
                  }
                }}
                className="resize-none h-full max-h-[500px] p-2 text-sm sm:text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Resume Text */}
        <Card className="w-full flex flex-col max-h-[600px]">
          <CardHeader>
            <CardTitle>Resume Text</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[200px]">
            <ScrollArea className="h-full">
              <Textarea
                value={resumeText}
                onChange={(e) => {
                  if (e.target.value !== originalResumeText) {
                    setResumeText(e.target.value);
                    setIsChanged(true);
                  } else {
                    setIsChanged(false);
                    setResumeText(originalResumeText);
                  }
                }}
                className="resize-none h-full max-h-[500px] p-2 text-sm sm:text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </ScrollArea>
          </CardContent>
        </Card>

        {/* LinkedIn PDF Text */}
        <Card className="w-full flex flex-col max-h-[600px]">
          <CardHeader>
            <CardTitle>LinkedIn PDF Text</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[200px]">
            <ScrollArea className="h-full">
              <Textarea
                value={linkedinText}
                onChange={(e) => {
                  if (e.target.value !== originalLinkedinText) {
                    setLinkedinText(e.target.value);
                    setIsChanged(true);
                  } else {
                    setIsChanged(false);
                    setLinkedinText(originalLinkedinText);
                  }
                }}
                className="resize-none h-full max-h-[500px] p-2 text-sm sm:text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className="w-full flex flex-col md:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[200px]">
            <ScrollArea className="h-full">
              <Textarea
                value={summmary}
                onChange={(e) => {
                  if (e.target.value !== originalSummary) {
                    setSummary(e.target.value);
                    setIsChanged(true);
                  } else {
                    setIsChanged(false);
                    setSummary(originalSummary);
                  }
                }}
                className="resize-none h-full p-2 text-sm sm:text-base focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          size="lg"
          disabled={!isChanged}
          onClick={handleSave}
          className="w-full sm:w-auto"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );

}
