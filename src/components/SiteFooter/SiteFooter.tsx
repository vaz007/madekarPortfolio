import Link from 'next/link';
import { Monogram } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { firm, pinCode } from '@/content/firm';
import { resolveFlags } from '@/config/flags';
import { dpdp } from '@/content/dpdp';
import { footerNav } from '@/lib/nav';
import { isPlaceholder, isVisible } from '@/lib/visible';

/** A link only once the value is real. */
function ContactValue({ value, href }: { value: string; href: string }) {
  if (isPlaceholder(value)) return <p>{value}</p>;
  return (
    <p>
      <a href={href} className="fl">{value}</a>
    </p>
  );
}

export function SiteFooter() {
  const links = [
    ...footerNav(resolveFlags()),
    ...(isVisible(dpdp) ? [{ href: '/data-protection', label: 'Data protection (DPDP)' }] : []),
  ];
  const shown = isVisible(firm);
  return (
    <footer className="on-navy">
      <div className="wrap pt-14 pb-8 desktop:pt-20">
        <div className="grid gap-x-12 gap-y-8 tablet:grid-cols-2 desktop:grid-cols-3">
          <div className="flex flex-col items-start gap-3">
            <Monogram reversed size={64} />
            <p className="serif text-[34px] leading-[1.15]">{copy.brand.name}</p>
            <p className="text-[15px] font-bold">{copy.brand.est}</p>
          </div>
          <address className="flex flex-col gap-4 text-[15px] leading-[1.75] not-italic">
            <div>
              {shown ? <p>{firm.address}</p> : null}
              <p>{shown ? `${copy.footer.city} ${pinCode}` : copy.footer.city}</p>
              <p>{copy.footer.state}</p>
            </div>
            {shown ? (
              <div>
                <ContactValue value={firm.telephone} href={`tel:${firm.telephone.replace(/[^+\d]/g, '')}`} />
                <ContactValue value={firm.email} href={`mailto:${firm.email}`} />
              </div>
            ) : null}
          </address>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-5 text-[15px] tablet:max-desktop:grid-cols-[auto_auto] tablet:max-desktop:justify-start">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="fl">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-gold pt-6 text-[14px] leading-[1.7] desktop:mt-14">
          <p className="max-w-[1080px] opacity-85">{copy.footer.statement}</p>
          <p className="opacity-85">{copy.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
