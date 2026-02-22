"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const createSchema = z.object({
  role: z.string().min(2, "Role is required"),
  level: z.enum(["Junior", "Mid", "Senior"]),
  type: z.enum(["Technical", "Behavioral", "Mixed"]),
  techstack: z.string().min(2, "Enter at least one tech e.g. React, TypeScript"),
  amount: z.number().min(3).max(15),
});

type CreateFormValues = z.infer<typeof createSchema>;

export function CreateInterviewForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<CreateFormValues>({
    resolver: zodResolver(createSchema),
    defaultValues: {
      role: "",
      level: "Mid",
      type: "Technical",
      techstack: "",
      amount: 5,
    },
  });

  const onSubmit = async (data: CreateFormValues) => {
    setIsLoading(true);
    try {
      const userRes = await fetch("/api/user");
      if (!userRes.ok) {
        toast.error("Please sign in to create an interview");
        router.push("/sign-in");
        return;
      }
      const user = await userRes.json();
      const userId = user?.id;
      if (!userId) {
        toast.error("Please sign in to create an interview");
        router.push("/sign-in");
        return;
      }

      const response = await fetch("/api/vapi/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: data.type,
          role: data.role,
          level: data.level,
          techstack: data.techstack,
          amount: data.amount,
          userid: userId,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        toast.error(result.error ?? "Failed to create interview");
        return;
      }

      toast.success("Interview created successfully!");
      router.push(`/interview/${result.interviewId}`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to create interview");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-xl">
      <h2>Create Interview</h2>
      <p className="text-light-100">
        Configure your mock interview. We&apos;ll generate tailored questions using AI.
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="form flex flex-col gap-4"
        >
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="label">Job Role</FormLabel>
                <FormControl>
                  <Input
                    className="input"
                    placeholder="e.g. Frontend Developer"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="label">Experience Level</FormLabel>
                <FormControl>
                  <select
                    className="input"
                    {...field}
                  >
                    <option value="Junior">Junior</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="label">Interview Type</FormLabel>
                <FormControl>
                  <select
                    className="input"
                    {...field}
                  >
                    <option value="Technical">Technical</option>
                    <option value="Behavioral">Behavioral</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="techstack"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="label">Tech Stack (comma-separated)</FormLabel>
                <FormControl>
                  <Input
                    className="input"
                    placeholder="e.g. React, TypeScript, Next.js"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="label">Number of Questions</FormLabel>
                <FormControl>
                  <Input
                    className="input"
                    type="number"
                    min={3}
                    max={15}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value, 10) : 0)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className={cn("btn")}
            disabled={isLoading}
          >
            {isLoading ? "Creating..." : "Create Interview"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
