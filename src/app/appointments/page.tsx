import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AppointmentScheduler } from '@/components/AppointmentScheduler/AppointmentScheduler';
import { PageIntro } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';
import { appointment, firm } from '@/content/firm';
import { hasAppointments } from '@/lib/nav';
import { isVisible } from '@/lib/visible';

// Held page: not indexed, not in the sitemap.
export const metadata: Metadata = { title: copy.appointments.title, robots: { index: false, follow: false } };

export default function AppointmentsPage() {
  const flags = resolveFlags();
  if (!hasAppointments(flags)) notFound();

  return (
    <div className="wrap sec">
      <PageIntro title={copy.appointments.title} lead={copy.appointments.lead} />
      <div className="mt-[var(--section-padding)]">
        <AppointmentScheduler
          access={flags.publicAppointments ? 'public' : 'invite'}
          url={flags.publicAppointments ? process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() : undefined}
          telephone={isVisible(firm) ? firm.telephone : null}
          details={isVisible(appointment) ? [appointment.length, appointment.place] : []}
        />
      </div>
    </div>
  );
}
