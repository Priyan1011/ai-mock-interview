import Link from "next/link";
import { redirect } from "next/navigation";
import dayjs from "dayjs";
import { Button } from "@/components/ui/button";
import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export default async function FeedbackPage({ params }: RouteParams) {
  const { id } = await params;

  const user = await getCurrentUser();
  const interview = await getInterviewById(id);
  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user?.id ?? "",
  });

  if (!interview) redirect("/");
  if (!user) redirect("/sign-in");
  if (!feedback) redirect(`/interview/${id}`);

  return (
    <div className="section-feedback">
      <h2>Feedback on the Interview - {interview.role} Interview</h2>

      <div className="flex flex-col gap-4">
        <div>
          <h3>Overall Impression</h3>
          <p className="text-2xl font-bold text-primary-200 mt-2">
            {feedback.totalScore}/100
          </p>
          <p className="text-sm text-light-100 mt-1">
            {feedback.createdAt
              ? dayjs(feedback.createdAt).format("MMM D, YYYY h:mm A")
              : "N/A"}
          </p>
        </div>

        <p className="text-light-100">{feedback.finalAssessment}</p>
      </div>

      <div>
        <h3>Breakdown of the Interview</h3>
        <div className="flex flex-col gap-4 mt-4">
          {feedback.categoryScores?.map((category, index) => (
            <div key={index} className="flex flex-col gap-1">
              <p className="font-semibold text-light-100">
                {index + 1}. {category.name} ({category.score}/100)
              </p>
              <p className="text-light-100">{category.comment}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3>Strengths</h3>
        <ul className="mt-2">
          {feedback.strengths?.map((strength, index) => (
            <li key={index} className="text-light-100">
              - {strength}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3>Areas for Improvement</h3>
        <ul className="mt-2">
          {feedback.areasForImprovement?.map((area, index) => (
            <li key={index} className="text-light-100">
              - {area}
            </li>
          ))}
        </ul>
      </div>

      <div className="buttons">
        <Link href="/">
          <Button variant="secondary" className="btn-secondary">
            Back to dashboard
          </Button>
        </Link>
        <Link href={`/interview/${id}`}>
          <Button className="btn-primary">Retake Interview</Button>
        </Link>
      </div>
    </div>
  );
}
