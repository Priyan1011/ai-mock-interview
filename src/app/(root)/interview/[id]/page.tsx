import { redirect } from "next/navigation";
import Agent from "@/components/Agent";
import DisplayTechIcons from "@/components/DisplayTechIcons";
import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export default async function InterviewDetailsPage({ params }: RouteParams) {
  const { id } = await params;

  const user = await getCurrentUser();
  const interview = await getInterviewById(id);

  if (!interview) redirect("/");
  if (!user) redirect("/sign-in");

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user.id,
  });

  const normalizedType = /mix/gi.test(interview.type) ? "Mixed" : interview.type;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2>{interview.role} Interview</h2>
        <div className="flex items-center gap-2">
          <span className="badge-text px-3 py-1 rounded-full bg-light-600 text-white">
            {normalizedType}
          </span>
          <DisplayTechIcons techstack={interview.techstack ?? []} />
        </div>
      </div>

      <Agent
        userName={user.name}
        userId={user.id}
        interviewId={id}
        feedbackId={feedback?.id}
        type="interview"
        questions={interview.questions}
      />
    </div>
  );
}
