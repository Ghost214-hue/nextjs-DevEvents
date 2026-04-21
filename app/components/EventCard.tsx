'use client';

import Link from 'next/link';
import Image from 'next/image';
import posthog from 'posthog-js';
interface Props {
    title: string;
    image: string;
    slug: string;
    location?: string;
    date?: string;
    time?: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
    return (
        <Link
            href={`/events/${slug}`}
            id="event-card"
            onClick={() => posthog.capture('event_card_clicked', { title, slug, location, date })}
        >
            <Image src={image} alt={title} width={410} height={310} className='poster' />
            <div className='flex grow gap-2'>
                <Image src="/icons/location.svg" alt="location" width={14} height={14} />
                <p>{location}</p>
                    </div>
                <p className='title'>{title}</p>
                <div className='datetime'>
                    <div>
                        <Image src="/icons/calender.svg" alt="calender" width={14} height={14} />
                        <p>{date}</p>
                    </div>
                    <div>
                        <Image src="/icons/clock.svg" alt="clock" width={14} height={14} />
                        <p>{time}</p>
                    </div>
                </div>
        

        </Link>
    )
}

export default EventCard