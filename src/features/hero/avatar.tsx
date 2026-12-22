import Image from 'next/image';
export function Avatar() {
  return (
    <div className="hero-avatar">
      <Image
        src="/hashan.webp"
        alt=""
        width={96}
        height={96}
        loading="eager"
        unoptimized
      />
    </div>
  );
}
