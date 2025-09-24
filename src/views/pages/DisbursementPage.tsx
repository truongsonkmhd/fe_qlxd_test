import { useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewDisbursementDialog } from "../disbursement/NewDisbursementDialog";
import { PlanCard } from "../disbursement/DisbursementHelper";
import { useProjects } from "@/hooks/project/useProjects";
import { DisbursementPlanGeneral, PlanItem } from "@/types/disbursement";
import { format } from "date-fns";
import { normalizePeriod } from "@/utils/period";
import useDisbursementPlansGeneral from "@/hooks/disbursement2/useDisbursementPlansGeneral";


// Utility to create a default plan
function createDefaultPlan(): DisbursementPlanGeneral {
  const d = new Date();
  const ym = (off: number) =>
    normalizePeriod(format(new Date(d.getFullYear(), d.getMonth() + off, 1), "yyyy-MM"));
  return {
    id: "Test-Default-Plan",
    namePlan: "Kế hoạch giải ngân mặc định",
    items: [
      { period: ym(0), plannedAmount: 0 },
    ],
  };
}

function HeaderBar() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-xl sm:text-2xl font-semibold break-words">
          Tài Chính · Kế hoạch & Giải Ngân
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Lập kế hoạch theo tháng, sau đó nhập giải ngân thực tế và đánh dấu % hoàn thành.
        </p>
      </div>
      <div className="self-start sm:self-auto">
        <NewDisbursementDialog isOnlyProject={false} />
      </div>
    </div>
  );
}

export default function DisbursementPage() {
  const {
    disbursementPlans,
    loadingDisbursementPlan,
    errorDisbursementPlan,
    fetchDisbursementPlans,
    createDisbursementPlan,
  } = useDisbursementPlansGeneral();
  const { projects } = useProjects();

  console.log("Plans from API:", disbursementPlans);
  console.table(disbursementPlans.map(p => ({ id: p.id, name: p.namePlan, items: p.items.length })));

  useEffect(() => {
    fetchDisbursementPlans();
  }, [fetchDisbursementPlans]);

  const effectivePlan = useMemo(() => {
    const planFromDb = disbursementPlans.length > 0 ? disbursementPlans[0] : null;

    console.log("Effective Plan Calculation:", disbursementPlans.length);
    if (planFromDb) {
      return {
        ...planFromDb,
        items: planFromDb.items.map((item: PlanItem) => ({
          ...item,
          period: normalizePeriod(item.period),
        })),
      };
    }

    if (!projects[0]?.id) return null;

    return createDefaultPlan();
  }, [disbursementPlans, projects]);

  const handleUpdatePlan = async (updated: DisbursementPlanGeneral) => {
    const seen = new Set<string>();
    const dedupedItems = updated.items
      .map((it) => ({ ...it, period: normalizePeriod(it.period) }))
      .filter((it) => {
        if (seen.has(it.period)) return false;
        seen.add(it.period);
        return true;
      });

    const cleaned: DisbursementPlanGeneral = { ...updated, items: dedupedItems };

    try {
      if (disbursementPlans.length > 0) {
        console.warn("Update plan not implemented in service. Consider adding an updateDisbursementPlan method to DisbursementPlansGeneralService.");
      } else {
        await createDisbursementPlan(cleaned);
      }
    } catch (error) {
      console.error("Failed to update/create plan:", error);
    }
  };

  return (
    <div className="grid gap-4 sm:gap-6 px-3 sm:px-6 py-4 sm:py-6">
      <HeaderBar />

      {loadingDisbursementPlan && (
        <div className="text-center text-muted-foreground">Đang tải...</div>
      )}
      {errorDisbursementPlan && (
        <div className="text-center text-red-500">{errorDisbursementPlan}</div>
      )}

      <Tabs defaultValue="plan" className="grid gap-4 sm:gap-6">
        <TabsList className="w-full overflow-x-auto whitespace-nowrap">
          <TabsTrigger className="shrink-0" value="plan">
            Kế hoạch
          </TabsTrigger>
          <TabsTrigger className="shrink-0" value="actual" disabled>
            Giải ngân thực tế
          </TabsTrigger>
        </TabsList>

        <TabsContent value="plan">
          {effectivePlan ? (
            <div className="overflow-x-auto">
              <PlanCard
                isTask={false}
                plan={effectivePlan}
                actualByPeriod={{}}
                onUpdatePlan={handleUpdatePlan}
              />
            </div>
          ) : (
            <div className="text-muted-foreground">Chưa có dự án để hiển thị kế hoạch.</div>
          )}
        </TabsContent>

        <TabsContent value="actual">
          <Card className="shadow-sm">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-lg sm:text-xl">Đề Nghị Giải Ngân</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <div className="text-muted-foreground">
                Chưa có dữ liệu giải ngân thực tế. Vui lòng thêm dữ liệu đề nghị giải ngân.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}