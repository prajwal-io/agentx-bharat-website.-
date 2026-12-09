import Image from "next/image";

type ExpectationNumber = "01" | "02" | "03" | "04" | "05" | "06";

export function ExperienceInkArt({ number }: { number: ExpectationNumber }) {
  return (
    <Image
      className="expect-ink-art"
      src={`/about/icons/expect-${number}.webp`}
      alt=""
      aria-hidden="true"
      width={480}
      height={480}
    />
  );
}
