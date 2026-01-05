"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

type QuestionRow = {
  id: number;
  question: string;
  answer: string | null;
  is_answered: boolean;
};

// const initialQuestions: QuestionRow[] = [
//   {
//     id: 1,
//     question: "What are your core skills?",
//     answer: "React, TypeScript, Node.js, MongoDB",
//     is_answered: true,
//   },
//   {
//     id: 2,
//     question: "Can you tell me about your work at Infosys?",
//     answer: null,
//     is_answered: false,
//   },
//   {
//     id: 3,
//     question: "How can I contact you?",
//     answer: "You can reach me via LinkedIn or email.",
//     is_answered: true,
//   },
//   {
//     id: 4,
//     question: "What are your core skills?",
//     answer: "React, TypeScript, Node.js, MongoDB",
//     is_answered: true,
//   },
//   {
//     id: 5,
//     question: "Can you tell me about your work at Infosys?",
//     answer: null,
//     is_answered: false,
//   },
//   {
//     id: 6,
//     question: "How can I contact you?",
//     answer: "You can reach me via LinkedIn or email.",
//     is_answered: true,
//   },
//   {
//     id: 7,
//     question: "What are your core skills?",
//     answer: "React, TypeScript, Node.js, MongoDB",
//     is_answered: true,
//   },
//   {
//     id: 8,
//     question: "Can you tell me about your work at Infosys?",
//     answer: null,
//     is_answered: false,
//   },
//   {
//     id: 9,
//     question: "How can I contact you?",
//     answer: "You can reach me via LinkedIn or email.",
//     is_answered: true,
//   },
//   {
//     id: 10,
//     question: "What are your core skills?",
//     answer: "React, TypeScript, Node.js, MongoDB",
//     is_answered: true,
//   },
//   {
//     id: 11,
//     question: "Can you tell me about your work at Infosys?",
//     answer: null,
//     is_answered: false,
//   },
//   {
//     id: 12,
//     question: "How can I contact you?",
//     answer: "You can reach me via LinkedIn or email.",
//     is_answered: true,
//   },
//   {
//     id: 13,
//     question: "What are your core skills?",
//     answer: "React, TypeScript, Node.js, MongoDB",
//     is_answered: true,
//   },
//   {
//     id: 14,
//     question: "Can you tell me about your work at Infosys?",
//     answer: null,
//     is_answered: false,
//   },
//   {
//     id: 15,
//     question: "How can I contact you?",
//     answer: "You can reach me via LinkedIn or email.",
//     is_answered: true,
//   },
// ];

export default function AdminDashboard() {
  const [questions, setQuestions] = useState<QuestionRow[]>([]);

  const fetchQuestions = async () => {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("id", { ascending: true });
    console.log(data);
    if (error) console.error(error);
    else if (data) setQuestions(data);
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null; // or a spinner

  const handleAnswerChange = (id: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, answer: value } : q))
    );
  };

  const handleSubmit = async (id: number) => {
    const { data, error } = await supabase
      .from("questions")
      .update({ answer: questions.find((q) => q.id === id)?.answer, is_answered: true })
      .eq("id", id);
    if (error) console.error(error);
    else fetchQuestions();
  };

  const TableColGroup = () => (
    <colgroup>
      <col style={{ width: "25%" }} />
      <col style={{ width: "40%" }} />
      <col style={{ width: "15%" }} />
      <col style={{ width: "20%" }} />
    </colgroup>
  );


  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Questions</CardTitle>
        </CardHeader>

        <CardContent>
          {/* Horizontal scroll for small screens */}
          <div className="relative w-full overflow-x-auto">
            <div className="min-w-[900px]">

              {/* Table Header (Sticky) */}
              <Table>
                <TableHeader className="sticky top-0 z-10 bg-background">
                  <TableRow>
                    <TableHead>Question</TableHead>
                    <TableHead>Answer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableColGroup />
              </Table>

              {/* Scrollable Table Body */}
              <ScrollArea className="h-[calc(100vh-20rem)]">
                <Table>
                  <TableColGroup />
                  <TableBody>
                    {questions.length > 0 ? questions.map((q) => (
                      <TableRow key={q.id}>
                        <TableCell className="align-center">
                          {q.question}
                        </TableCell>

                        <TableCell>
                          <Input
                            placeholder="Type your answer..."
                            value={q.answer ?? ""}
                            onChange={(e) =>
                              handleAnswerChange(q.id, e.target.value)
                            }
                          />
                        </TableCell>

                        <TableCell>
                          {q.is_answered ? (
                            <Badge>Answered</Badge>
                          ) : (
                            <Badge variant="secondary">Unanswered</Badge>
                          )}
                        </TableCell>

                        <TableCell>
                          <Button
                            size="sm"
                            onClick={() => handleSubmit(q.id)}
                          >
                            {q.is_answered ? "Update" : "Answer"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                          No questions found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>

            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

