import Image from "next/image";

type ProfileId = "dev" | "ai" | "design" | "entrepreneurs" | "beginners";

export default function ParticipantInkArt({ id }: { id: ProfileId }) {
  return (
    <Image
      className="profile-ink-art"
      src={`/about/icons/profile-${id}.webp`}
      alt=""
      aria-hidden="true"
      width={480}
      height={480}
    />
  );
}
