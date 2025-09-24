
import apiService from '@/apis/apiService';
import { DisbursementPlanForProject } from '@/types/disbursement';

const BASE_ENDPOINT = '/disbursement-plan-for-project';
const DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT = `${BASE_ENDPOINT}/get-all`;
const DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_DELETE = `${BASE_ENDPOINT}/delete`;
const DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_CREATE = `${BASE_ENDPOINT}/add`;
const DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_GET_BY_ID = `${BASE_ENDPOINT}/get-disbursement-plan-for-project-by-id`;

const DisbursementPlanForProjectService = {
    getAll: (): Promise<DisbursementPlanForProject[]> => {
        return apiService.get<DisbursementPlanForProject[]>(DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT);
    },

    getById: (id: string): Promise<DisbursementPlanForProject> => {
        return apiService.get<DisbursementPlanForProject>(`${DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_GET_BY_ID}/${id}`);
    },

    create: (payload: DisbursementPlanForProject): Promise<DisbursementPlanForProject> => {
        return apiService.post<DisbursementPlanForProject>(DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_CREATE, payload);
    },

    delete: (id: string): Promise<void> => {
        return apiService.delete<void>(`${DISBURSEMENT_PLAN_FOR_PROJECT_ENDPOINT_DELETE}/${id}`);
    },
};

export default DisbursementPlanForProjectService;