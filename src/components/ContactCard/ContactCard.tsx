import { advocates } from '@/content/advocates';
import { copy } from '@/content/copy';
import { firm, pinCode } from '@/content/firm';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible, visible } from '@/lib/visible';
import { CardStage, type Person } from './CardStage';

export { ContactValue } from './ContactValue';

export function ContactCard() {
  const labels = copy.contactCard;
  const review = isReview();
  const rows = (pairs: [string, string][]) =>
    pairs.filter(([, value]) => value && (review || !isPlaceholder(value))).map(([label, value]) => ({ label, value }));

  const firmEntry: Person[] = [{
    tab: 'Firm',
    name: copy.brand.name,
    roles: [copy.home.practice],
    rows: isVisible(firm)
      ? rows([
          [labels.chambers, `${firm.address}, ${labels.city} ${pinCode}`],
          [labels.telephone, firm.telephone],
          [labels.email, firm.email],
          [labels.hours, firm.hours],
        ])
      : [],
  }];
  const people: Person[] = visible(advocates).map((person) => ({
    tab: person.name.split(' ')[0] ?? person.name,
    name: person.name,
    roles: [copy.advocates.role, ...visible(person.otherRoles ?? []).map((other) => other.title)],
    rows: rows([
      [labels.telephone, person.telephone],
      [labels.email, person.email],
      ['Enrolment number', person.enrolmentNumber],
      ['Bar association', person.barAssociation],
    ]),
  }));

  return <CardStage people={[...firmEntry, ...people]} organisation={copy.brand.name} />;
}
