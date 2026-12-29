import Image from 'next/image';

export default function RoomFallback() {
	return <Image src="/images/dev-room-fallback.svg" alt="" fill priority sizes="(max-width: 1023px) 100vw, 60vw" className="object-contain p-2 sm:p-4" />;
}
