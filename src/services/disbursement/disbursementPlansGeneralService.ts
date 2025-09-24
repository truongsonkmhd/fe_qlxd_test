
import apiService from '@/apis/apiService';
import { DisbursementPlanGeneral } from '@/types/disbursement';

const BASE_ENDPOINT = '/disbursement-plans-general';
const DISBURSEMENT_PLANS_GENERAL_ENDPOINT = `${BASE_ENDPOINT}/get-all`;
const DISBURSEMENT_PLANS_GENERAL_ENDPOINT_DELETE = `${BASE_ENDPOINT}/delete`;
const DISBURSEMENT_PLANS_GENERAL_ENDPOINT_CREATE = `${BASE_ENDPOINT}/add`;
const DISBURSEMENT_PLANS_GENERAL_ENDPOINT_GET_BY_ID = `${BASE_ENDPOINT}/get-disbursement-plan-by-id`;

const DisbursementPlansGeneralService = {
    getAll: (): Promise<DisbursementPlanGeneral[]> => {
        return apiService.get<DisbursementPlanGeneral[]>(DISBURSEMENT_PLANS_GENERAL_ENDPOINT);
    },

    getById: (id: string): Promise<DisbursementPlanGeneral> => {
        return apiService.get<DisbursementPlanGeneral>(`${DISBURSEMENT_PLANS_GENERAL_ENDPOINT_GET_BY_ID}/${id}`);
    },

    create: (payload: DisbursementPlanGeneral): Promise<DisbursementPlanGeneral> => {
        return apiService.post<DisbursementPlanGeneral>(DISBURSEMENT_PLANS_GENERAL_ENDPOINT_CREATE, payload);
    },

    delete: (id: string): Promise<void> => {
        return apiService.delete<void>(`${DISBURSEMENT_PLANS_GENERAL_ENDPOINT_DELETE}/${id}`);
    },
};

export default DisbursementPlansGeneralService;