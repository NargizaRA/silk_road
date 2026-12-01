import type { NavigateFn } from '@/types/navigation';
import { EventFormatGrid } from '@/components/sections/EventFormatGrid';

interface EventsPageProps {
  onNavigate: NavigateFn;
}

export function EventsPage({ onNavigate }: EventsPageProps) {
  return <EventFormatGrid onNavigate={onNavigate} />;
}
