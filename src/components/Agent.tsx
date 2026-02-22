"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { vapi } from "@/lib/vapi.sdk";
import { interviewer } from "@/constants";
import { createFeedback } from "@/lib/actions/general.action";
import { cn } from "@/lib/utils";
import type { SavedMessage } from "@/types";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface AgentProps {
  userName: string;
  userId: string;
  interviewId: string;
  feedbackId?: string;
  type: "generate" | "interview";
  questions?: string[];
}

export default function Agent({
  userName,
  userId,
  interviewId,
  feedbackId,
  type,
  questions,
}: AgentProps) {
  const router = useRouter();
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState("");

  useEffect(() => {
    const onCallStart = () => setCallStatus(CallStatus.ACTIVE);
    const onCallEnd = () => setCallStatus(CallStatus.FINISHED);

    const onMessage = (message: Record<string, unknown>) => {
      const transcript = (message.transcript as string) ?? (message as { content?: string }).content;
      const transcriptType = message.transcriptType as string;
      const role = (message.role as string) === "user" ? "user" : "assistant";
      if ((transcriptType === "final" || message.type === "transcript") && transcript) {
        const newMessage: SavedMessage = { role, content: transcript };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);
    const onError = (error: Error) => console.error("Vapi error:", error);

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }
  }, [messages]);

  useEffect(() => {
    const handleGenerateFeedback = async (msgs: SavedMessage[]) => {
      const { success } = await createFeedback({
        interviewId,
        userId,
        transcript: msgs,
        feedbackId,
      });

      if (success) {
        router.push(`/interview/${interviewId}/feedback`);
      } else {
        console.error("Error saving feedback");
        router.push("/");
      }
    };

    if (callStatus === CallStatus.FINISHED) {
      if (type === "generate") {
        router.push("/");
      } else {
        handleGenerateFeedback(messages);
      }
    }
  }, [callStatus, messages, feedbackId, interviewId, router, type, userId]);

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);

    if (type === "generate") {
      const workflowId = process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID;
      if (workflowId) {
        await vapi.start(
          undefined,
          undefined,
          undefined,
          workflowId,
          { variableValues: { username: userName, userid: userId } }
        );
      } else {
        console.error("Workflow ID not configured");
        setCallStatus(CallStatus.INACTIVE);
      }
    } else {
      const formattedQuestions = questions
        ?.map((q) => `- ${q}`)
        .join("\n") ?? "";

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await vapi.start(interviewer as any, {
        variableValues: { questions: formattedQuestions },
      });
    }
  };

  const handleDisconnect = () => {
    setCallStatus(CallStatus.FINISHED);
    vapi.stop();
  };

  return (
    <div className="call-view">
      <div className="card-interviewer">
        <div className={cn("avatar", isSpeaking && "animate-speak")} />
        <h3>AI Interviewer</h3>
      </div>

      <div className="card-border">
        <div className="card-content transcript-border">
          <div className="transcript">
            <p>{lastMessage || "Your transcript will appear here..."}</p>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <p className="text-sm text-light-100">{userName}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        {callStatus !== CallStatus.ACTIVE ? (
          <button
            type="button"
            onClick={handleCall}
            className="btn-call"
            disabled={callStatus === CallStatus.CONNECTING}
          >
            {callStatus === CallStatus.INACTIVE || callStatus === CallStatus.FINISHED
              ? "Call"
              : ". . ."}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleDisconnect}
            className="btn-disconnect"
          >
            End
          </button>
        )}
      </div>
    </div>
  );
}
