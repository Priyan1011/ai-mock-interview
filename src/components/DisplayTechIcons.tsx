import Image from "next/image";
import { getTechLogos } from "@/lib/utils";

interface DisplayTechIconsProps {
  techstack?: string[] | null;
}

export default function DisplayTechIcons({ techstack }: DisplayTechIconsProps) {
  const logos = getTechLogos(techstack ?? []);

  return (
    <div className="flex flex-wrap gap-2">
      {logos.map(({ tech, url }) => (
        <div
          key={tech}
          className="relative group flex items-center justify-center w-8 h-8 rounded bg-dark-200"
          title={tech}
        >
          <Image
            src={url}
            alt={tech}
            width={24}
            height={24}
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}
