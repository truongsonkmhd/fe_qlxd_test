import { useState, useCallback } from 'react';
import { DisbursementPlanGeneral } from '@/types/disbursement';
import DisbursementPlansGeneralService from '@/services/disbursement/disbursementPlansGeneralService';

interface UseDisbursementPlansGeneralReturn {
    disbursementPlans: DisbursementPlanGeneral[];
    disbursementPlan: DisbursementPlanGeneral | null;
    loadingDisbursementPlan: boolean;
    errorDisbursementPlan: string | null;
    fetchDisbursementPlans: () => Promise<void>;
    fetchDisbursementPlanById: (id: string) => Promise<void>;
    createDisbursementPlan: (payload: DisbursementPlanGeneral) => Promise<void>;
    deleteDisbursementPlan: (id: string) => Promise<void>;
}


const useDisbursementPlansGeneral = (): UseDisbursementPlansGeneralReturn => {
    const [disbursementPlans, setPlans] = useState<DisbursementPlanGeneral[]>([]);
    const [disbursementPlan, setPlan] = useState<DisbursementPlanGeneral | null>(null);
    const [loadingDisbursementPlan, setLoading] = useState<boolean>(false);
    const [errorDisbursementPlan, setError] = useState<string | null>(null);

    const fetchDisbursementPlans = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementPlansGeneralService.getAll();
            setPlans(response);
        } catch (err) {
            setError('Không thể tải danh sách kế hoạch giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchDisbursementPlanById = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementPlansGeneralService.getById(id);
            setPlan(response);
        } catch (err) {
            setError('Không thể tải thông tin kế hoạch giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const createDisbursementPlan = useCallback(async (payload: DisbursementPlanGeneral) => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementPlansGeneralService.create(payload);
            setPlans((prev) => [...prev, response]);
        } catch (err) {
            setError('Không thể tạo kế hoạch giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteDisbursementPlan = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            await DisbursementPlansGeneralService.delete(id);
            setPlans((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            setError('Không thể xóa kế hoạch giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        disbursementPlans,
        disbursementPlan,
        loadingDisbursementPlan,
        errorDisbursementPlan,
        fetchDisbursementPlans,
        fetchDisbursementPlanById,
        createDisbursementPlan,
        deleteDisbursementPlan,
    };
};

export default useDisbursementPlansGeneral;