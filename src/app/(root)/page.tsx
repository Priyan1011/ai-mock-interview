import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

export default async function Home() {
  const user = await getCurrentUser();
  const userId = user?.id;

  if (!userId) {
    redirect("/sign-in");
  }

  const [userInterviews, allInterviews] = await Promise.all([
    getInterviewsByUserId(userId),
    getLatestInterviews({ userId }),
  ]);

  const hasPastInterviews = (userInterviews?.length ?? 0) > 0;
  const hasUpcomingInterviews = (allInterviews?.length ?? 0) > 0;

  return (
    <div className="flex flex-col gap-12">
      <section className="card-cta">
        <div>
          <h2>Get Interview-Ready with AI-Powered Practice & Feedback</h2>
          <p className="text-light-100 mt-2">
            Practice real interview questions & get instant feedback
          </p>
        </div>
        <Link href="/create">
          <Button className="btn-primary">Start an Interview</Button>
        </Link>
      </section>

      <section className="flex flex-col gap-6">
        <h3>Your Interviews</h3>
        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews?.map((interview) => (
              <InterviewCard
                key={interview.id}
                interviewId={interview.id!}
                userId={userId}
                role={interview.role}
                type={interview.type}
                techstack={interview.techstack}
                createdAt={interview.createdAt}
                coverImage={interview.coverImage}
              />
            ))
          ) : (
            <p className="text-light-100">You haven&apos;t taken any interviews yet</p>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h3>Take Interviews</h3>
        <div className="interviews-section">
          {hasUpcomingInterviews ? (
            allInterviews?.map((interview) => (
              <InterviewCard
                key={interview.id}
                interviewId={interview.id!}
                userId={userId}
                role={interview.role}
                type={interview.type}
                techstack={interview.techstack}
                createdAt={interview.createdAt}
                coverImage={interview.coverImage}
              />
            ))
          ) : (
            <p className="text-light-100">There are no interviews available</p>
          )}
        </div>
      </section>
    </div>
  );
}
