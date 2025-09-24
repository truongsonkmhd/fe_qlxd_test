import { useState, useCallback } from 'react';
import { DisbursementPlanForProject } from '@/types/disbursement';
import DisbursementPlanForProjectService from '@/services/disbursement/disbursementPlanForProjectService';

interface UseDisbursementPlanForProjectReturn {
  disbursements: DisbursementPlanForProject[];
  disbursement: DisbursementPlanForProject | null;
  loading: boolean;
  error: string | null;
  fetchDisbursements: () => Promise<void>;
  fetchDisbursementById: (id: string) => Promise<void>;
  createDisbursement: (payload: DisbursementPlanForProject) => Promise<void>;
  deleteDisbursement: (id: string) => Promise<void>;
}

const useDisbursementPlanForProjectGeneral = (): UseDisbursementPlanForProjectReturn => {
  const [disbursements, setDisbursements] = useState<DisbursementPlanForProject[]>([]);
  const [disbursement, setDisbursement] = useState<DisbursementPlanForProject | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDisbursements = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await DisbursementPlanForProjectService.getAll();
      setDisbursements(response);
    } catch (err) {
      setError('Không thể tải danh sách kế hoạch giải ngân');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDisbursementById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await DisbursementPlanForProjectService.getById(id);
      setDisbursement(response);
    } catch (err) {
      setError('Không thể tải thông tin kế hoạch giải ngân');
    } finally {
      setLoading(false);
    }
  }, []);

  const createDisbursement = useCallback(async (payload: DisbursementPlanForProject) => {
    setLoading(true);
    setError(null);
    try {
      const response = await DisbursementPlanForProjectService.create(payload);
      setDisbursements((prev) => [...prev, response]);
    } catch (err) {
      setError('Không thể tạo kế hoạch giải ngân');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteDisbursement = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await DisbursementPlanForProjectService.delete(id);
      setDisbursements((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError('Không thể xóa kế hoạch giải ngân');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    disbursements,
    disbursement,
    loading,
    error,
    fetchDisbursements,
    fetchDisbursementById,
    createDisbursement,
    deleteDisbursement,
  };
};

export default useDisbursementPlanForProjectGeneral;