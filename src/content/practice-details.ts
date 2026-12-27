// DRAFTS written for the advocates to review. General law only, not claims about the firm.
// Not in the copy deck and not approved. Approving an area name does not approve its draft.
import type { PracticeAreaSlug, Review } from './types';

export type PracticeDetail = Review & { description: string; matters: string[] };

export const practiceDetails: Record<PracticeAreaSlug, PracticeDetail> = {
  'civil-litigation': {
    status: 'proposed',
    description: "Civil litigation concerns disputes between persons or organisations over private rights and obligations. In India, civil suits are generally governed by the Code of Civil Procedure, 1908, and special statutes. A court may grant remedies such as money decrees, declarations, injunctions or specific relief, depending on the facts and the law.",
    matters: ["Recovery suits", "Declaratory suits", "Partition suits"],
  },
  'commercial-litigation': {
    status: 'proposed',
    description: "Commercial litigation concerns disputes arising from business and trade. The Commercial Courts Act, 2015 provides for commercial courts and commercial divisions of High Courts to hear commercial disputes of a specified value, with particular procedures for disclosure, case management and, in certain suits, mediation before filing.",
    matters: ["Supply and distribution disputes", "Partnership disputes", "Commercial recovery claims"],
  },
  'property-and-real-estate-disputes': {
    status: 'proposed',
    description: "This area covers disputes about ownership, possession, use and transfer of immovable property. Relevant laws include the Transfer of Property Act, 1882, the Registration Act, 1908, and, in Maharashtra, laws on co-operative housing societies, rent control and real estate regulation. The proper forum depends on the nature of the claim.",
    matters: ["Title and possession claims", "Co-operative housing society disputes", "Developer and purchaser disputes"],
  },
  'contractual-disputes': {
    status: 'proposed',
    description: "Contractual disputes arise over the formation, meaning, performance or termination of agreements. In India they are governed mainly by the Indian Contract Act, 1872, and the Specific Relief Act, 1963, along with the terms of the agreement. Remedies may include damages, specific performance or injunctions, subject to limitation periods.",
    matters: ["Breach of contract claims", "Specific performance suits", "Termination disputes"],
  },
  'arbitration-and-dispute-resolution': {
    status: 'proposed',
    description: "Arbitration is a process in which parties agree to have a dispute decided by a private tribunal instead of a court. In India it is governed by the Arbitration and Conciliation Act, 1996. Courts may be approached for limited purposes, including interim measures, appointment of arbitrators, and challenges to or enforcement of awards.",
    matters: ["Interim measure applications", "Arbitral proceedings", "Challenges to arbitral awards"],
  },
  'testamentary-and-succession-matters': {
    status: 'proposed',
    description: "This area concerns how a person's property passes after death, with or without a will. The applicable law depends partly on the person's religion and includes the Indian Succession Act, 1925 and the Hindu Succession Act, 1956. Court proceedings may be needed to establish a will or authority to administer an estate.",
    matters: ["Probate petitions", "Letters of administration", "Succession certificate applications"],
  },
  'injunctions-and-interim-relief': {
    status: 'proposed',
    description: "Interim relief consists of temporary orders made while proceedings are pending, often to preserve property or the existing position. An injunction requires a party to do, or refrain from doing, a particular act. Courts consider factors such as a prima facie case, balance of convenience and irreparable harm.",
    matters: ["Temporary injunction applications", "Appointment of receivers", "Attachment before judgment"],
  },
  'civil-appeals-and-revisions': {
    status: 'proposed',
    description: "An appeal asks a higher court to reconsider a decree or appealable order. Revision is a narrower supervisory power, mainly concerning jurisdictional errors by a subordinate court. The Code of Civil Procedure, 1908 and other statutes determine which remedy is available, before which court and within what time.",
    matters: ["First appeals", "Second appeals", "Civil revision applications"],
  },
  'writ-proceedings': {
    status: 'proposed',
    description: "Writ proceedings invoke the constitutional jurisdiction of the High Courts under Article 226, or of the Supreme Court under Article 32. They are commonly brought against public authorities. The writs include habeas corpus, mandamus, prohibition, certiorari and quo warranto. Relief is discretionary in many cases and alternative remedies may be relevant.",
    matters: ["Challenges to administrative orders", "Municipal and planning matters", "Service matters"],
  },
  'execution-proceedings': {
    status: 'proposed',
    description: "Execution is the process of giving effect to a decree or enforceable order. Under the Code of Civil Procedure, 1908, the decree holder may apply to the competent court, which can use measures such as attachment and sale of property or delivery of possession. Objections by affected persons may also be decided.",
    matters: ["Attachment and sale of property", "Delivery of possession", "Objections to execution"],
  },
};
