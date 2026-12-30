import Image from 'next/image';

export default function RoomFallback() {
	return <Image src="/images/studio.png" alt="" fill unoptimized loading="eager" sizes="100vw" className="object-contain p-4" />;
}
