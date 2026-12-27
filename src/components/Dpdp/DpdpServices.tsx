import { dpdp } from '@/content/dpdp';

export function DpdpAreas() {
  return (
    <ul className="grid gap-px bg-line tablet:grid-cols-2 lg:grid-cols-3">
      {dpdp.areas.map((area) => (
        <li key={area.name} className="dcard">
          <h3 className="serif text-[24px] leading-[1.25]">{area.name}</h3>
          <p className="mt-2 text-[16px] text-muted">{area.text}</p>
        </li>
      ))}
    </ul>
  );
}
