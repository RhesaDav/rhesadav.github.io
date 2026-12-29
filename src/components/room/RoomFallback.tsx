import Image from 'next/image';

export default function RoomFallback() {
	return <Image src="/images/studio.png" alt="" fill unoptimized loading="eager" sizes="(max-width: 1023px) 100vw, 60vw" className="object-contain p-2 sm:p-4" />;
}
