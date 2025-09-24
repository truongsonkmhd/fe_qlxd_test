import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Plus, Trash2, Calendar } from "lucide-react";
import { format } from "date-fns";
import {
  BaseDisbursementPlan,
  DisbursementPlanGeneral,
  DisbursementPlanForProject,
  PlanItem,
} from "@/types/disbursement";
import { formatMoney } from "@/utils/formatMoney";
import { Project } from "@/types/project";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { MonthYearPicker } from "@/components/ui/MonthYearPicker";
import { numberToVietnameseText } from "@/components/ui/numberToVietnameseText";

// 👇 KHAI BÁO GENERIC, đảm bảo plan luôn extends BaseDisbursementPlan
export function PlanCard<T extends BaseDisbursementPlan>({
  isTask,
  plan,
  actualByPeriod,
  onUpdatePlan,
  onDelete,
  budget,
}: {
  project?: Project;
  budget?: number;
  isTask: boolean;
  plan: T; // 👈 linh hoạt: có thể là DisbursementPlanGeneral hoặc DisbursementPlanForProject
  actualByPeriod: Record<string, number>;
  onUpdatePlan: (p: T) => void;
  onDelete?: (id: string) => void;
}) {
  const totalPlan = plan.items.reduce((s, i) => s + i.plannedAmount, 0);
  const totalActual = plan.items.reduce((s, i) => s + (actualByPeriod[i.period] || 0), 0);
  const pctTotal = totalPlan ? Math.round((totalActual / totalPlan) * 100) : 0;
  const statCols = isTask && budget !== undefined ? "sm:grid-cols-4" : "sm:grid-cols-3";
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const computeNextFreeYM = (taken: Set<string>) => {
    const d = new Date();
    let ym = format(d, "yyyy-MM");
    while (taken.has(ym)) {
      d.setMonth(d.getMonth() + 1);
      ym = format(d, "yyyy-MM");
    }
    return ym;
  };

  const [newPeriod, setNewPeriod] = useState(() => {
    const existing = new Set(plan.items.map((i) => i.period));
    return computeNextFreeYM(existing);
  });

  const [newAmount, setNewAmount] = useState(0);
  const [amountText, setAmountText] = useState<string>(numberToVietnameseText(newAmount));

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) || 0;
    setNewAmount(value);
    setAmountText(value > 0 ? numberToVietnameseText(value) : "");
  };

  const addRow = () => {
    const takenBefore = new Set(plan.items.map((i) => i.period));
    let periodToUse = newPeriod;
    if (takenBefore.has(periodToUse)) {
      periodToUse = computeNextFreeYM(takenBefore);
    }

    const newItem: PlanItem = {
      period: periodToUse,
      plannedAmount: newAmount,
    };

    onUpdatePlan({
      ...plan,
      items: [...plan.items, newItem],
    } as T);

    setIsDialogOpen(false);
    const takenAfter = new Set([...takenBefore, periodToUse]);
    setNewPeriod(computeNextFreeYM(takenAfter));
    setNewAmount(0);
    setAmountText("");
  };

  const update = (idx: number, patch: Partial<PlanItem>) => {
    const items = [...plan.items];
    items[idx] = { ...items[idx], ...patch } as PlanItem;
    onUpdatePlan({ ...plan, items } as T);
  };

  const remove = (idx: number) => {
    onUpdatePlan({ ...plan, items: plan.items.filter((_, i) => i !== idx) } as T);
  };

  const handleDeletePlan = () => {
    if (onDelete && confirm(`Xóa kế hoạch giải ngân ${plan.id}?`)) {
      onDelete(plan.id);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl flex justify-between items-center">
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              title="Xóa kế hoạch"
              onClick={handleDeletePlan}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </CardTitle>
        {plan.namePlan && <CardDescription className="mt-1">{plan.namePlan}</CardDescription>}
      </CardHeader>

      <CardContent className="grid gap-4">
        {/* ... GIỮ NGUYÊN PHẦN TABLE & STAT như code bạn đưa */}
        {/* Chỉ thay đổi nhỏ ở kiểu để onUpdatePlan nhận đúng T */}
      </CardContent>
    </Card>
  );
}

// Giữ nguyên Stat helper
function Stat({ label, value, muted = false }: { muted?: boolean; label: string; value: string }) {
  return (
    <Card className={muted ? "bg-muted/80" : "bg-muted/30"}>
      <CardContent className="p-4">
        <div className="text-muted-foreground text-sm">{label}</div>
        <div className="text-xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  );
}
