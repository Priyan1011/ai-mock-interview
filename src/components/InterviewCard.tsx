import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import DisplayTechIcons from "@/components/DisplayTechIcons";
import { cn, getRandomInterviewCover } from "@/lib/utils";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";

interface InterviewCardProps {
  interviewId: string;
  userId: string;
  role: string;
  type: string;
  techstack?: string[];
  createdAt: string;
  coverImage?: string;
}

export default async function InterviewCard({
  interviewId,
  userId,
  role,
  type,
  techstack,
  createdAt,
  coverImage: propCoverImage,
}: InterviewCardProps) {
  const feedback = await getFeedbackByInterviewId({
    interviewId,
    userId,
  });

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;
  const badgeColor: Record<string, string> = {
    Behavioral: "bg-light-400",
    Mixed: "bg-light-600",
    Technical: "bg-light-800",
  };
  const badgeClass = badgeColor[normalizedType] ?? "bg-light-600";

  const formattedDate = dayjs(
    feedback?.createdAt ?? createdAt ?? Date.now()
  ).format("MMM D, YYYY");

  const coverImage = propCoverImage ?? getRandomInterviewCover();

  return (
    <div className="card-interview card">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "badge-text px-3 py-1 rounded-full text-white",
            badgeClass
          )}
        >
          {normalizedType}
        </span>
      </div>

      <div className="relative w-full h-32 rounded-lg overflow-hidden">
        <Image
          src={coverImage}
          alt={`${role} interview`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 300px"
          unoptimized
        />
      </div>

      <h3 className="interview-text font-semibold">{role} Interview</h3>

      <div className="flex items-center gap-4 text-sm text-light-100">
        <span>{formattedDate}</span>
        <span className="flex items-center gap-1">
          <span className="progress px-2 py-0.5 rounded text-xs">
            {feedback?.totalScore ?? "---"}/100
          </span>
        </span>
      </div>

      <p className="text-light-100 text-sm line-clamp-2">
        {feedback?.finalAssessment ??
          "You haven't taken this interview yet. Take it now to improve your skills."}
      </p>

      <div className="flex gap-2">
        <DisplayTechIcons techstack={techstack ?? []} />
      </div>

      <Link href={feedback ? `/interview/${interviewId}/feedback` : `/interview/${interviewId}`}>
        <Button variant="secondary" className="w-full">
          {feedback ? "Check Feedback" : "View Interview"}
        </Button>
      </Link>
    </div>
  );
}
