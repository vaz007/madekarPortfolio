export type Review = {
  status: 'proposed' | 'in_review' | 'approved' | 'withdrawn';
  approvedBy?: 'mukund-madekar' | 'devika-madekar';
  approvedOn?: string;
};

export type Firm = Review & {
  name: 'Madekar & Company'; established: 1963;
  founder: { name: string; portrait?: Photo; history?: string };
  address: string; telephone: string; email: string; hours: string;
};

export type Milestone = Review & { year: number; title: string; text: string; source: string };

export type Photo = { src: string; alt: string; taken?: string; source: string; licence?: string };

export type OtherRole = Review & { title: string };

export type Advocate = Review & {
  slug: string; name: string; portrait?: Photo; biography?: string;
  otherRoles?: OtherRole[];
  areas: PracticeAreaSlug[];
  professionalQualifications: string[]; academicQualifications: string[];
  enrolmentNumber: string; enrolledOn: string;
  originalBarCouncil: string; currentBarCouncil: string; barAssociation: string;
  telephone: string; email: string; declarationSignedOn: string;
};

export type PracticeArea = Review & {
  slug: PracticeAreaSlug; name: string; window: WindowId;
  description?: string; matters?: string[];
};

export type Location = Review & { name: string; lonLat: [number, number]; kind: 'base' };

export type PracticeAreaSlug =
  | 'civil-litigation'
  | 'commercial-litigation'
  | 'property-and-real-estate-disputes'
  | 'contractual-disputes'
  | 'arbitration-and-dispute-resolution'
  | 'testamentary-and-succession-matters'
  | 'injunctions-and-interim-relief'
  | 'civil-appeals-and-revisions'
  | 'writ-proceedings'
  | 'execution-proceedings';

export type WindowId = PracticeAreaSlug;
