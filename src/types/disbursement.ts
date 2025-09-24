import { RelatedDocument } from "./project";

export type DisbursementItem = {
  id: string;
  description: string;
  amount: number;
  taxRate: number;
};

interface Milestone {
  id: string;
  milestioneName: string;
}

export type Disbursement = {
  id: string;
  code: string;
  projectId: string;
  period: string;
  items: DisbursementItem[];
  note?: string;
  relatedDocuments?: (RelatedDocument | File)[];
  milestone: Milestone[];
  advanceDeduction: number;
  completionPct: number;
};

export type PlanItem = {
  period: string;
  plannedAmount: number;
};

export type BaseDisbursementPlan = {
  id: string;
  namePlan: string;
  items: PlanItem[];
};

export type DisbursementPlanGeneral = BaseDisbursementPlan & {};

export type DisbursementPlanForProject = BaseDisbursementPlan & {
  projectId: string;
};
