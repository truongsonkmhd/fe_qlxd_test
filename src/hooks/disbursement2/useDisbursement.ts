import { useState, useCallback } from 'react';
import { Disbursement } from '@/types/disbursement';
import { ProjectPayload } from '@/types/project';
import DisbursementService from '@/services/disbursement/disbursementService2';


interface UseDisbursementReturn {
    disbursements: Disbursement[];
    disbursement: Disbursement | null;
    loading: boolean;
    error: string | null;
    fetchDisbursements: () => Promise<void>;
    fetchDisbursementById: (id: string) => Promise<void>;
    createDisbursement: (payload: Disbursement) => Promise<void>;
    deleteDisbursement: (id: string) => Promise<void>;
}


const useDisbursement = (): UseDisbursementReturn => {
    const [disbursements, setDisbursements] = useState<Disbursement[]>([]);
    const [disbursement, setDisbursement] = useState<Disbursement | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchDisbursements = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementService.getAll();
            setDisbursements(response);
        } catch (err) {
            setError('Không thể tải danh sách giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchDisbursementById = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementService.getById(id);
            setDisbursement(response);
        } catch (err) {
            setError('Không thể tải thông tin giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const createDisbursement = useCallback(async (payload: Disbursement) => {
        setLoading(true);
        setError(null);
        try {
            const response = await DisbursementService.create(payload);
            setDisbursements((prev) => [...prev, response]);
        } catch (err) {
            setError('Không thể tạo giải ngân');
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteDisbursement = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            await DisbursementService.delete(id);
            setDisbursements((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            setError('Không thể xóa giải ngân');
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

export default useDisbursement;