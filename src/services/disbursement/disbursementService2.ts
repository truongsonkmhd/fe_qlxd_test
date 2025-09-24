
import apiService from '@/apis/apiService';
import { Disbursement } from '@/types/disbursement';
import { Project, ProjectPayload } from '@/types/project';

const BASE_ENDPOINT = '/disbursements';

const DISBURSEMENT_ENDPOINT = `${BASE_ENDPOINT}/get-all`;
const DISBURSEMENT_ENDPOINT_DELETE = `${BASE_ENDPOINT}/delete`;
const DISBURSEMENT_ENDPOINT_CREATE = `${BASE_ENDPOINT}/add`;
const DISBURSEMENT_ENDPOINT_GET_BY_ID = `${BASE_ENDPOINT}/get-disbursement-plan-by-id`;

const DisbursementService = {
    getAll: (): Promise<Disbursement[]> => {
        return apiService.get<Disbursement[]>(DISBURSEMENT_ENDPOINT);
    },

    getById: (id: string): Promise<Disbursement> => {
        return apiService.get<Disbursement>(`${DISBURSEMENT_ENDPOINT_GET_BY_ID}/${id}`);
    },

    create: (payload: Disbursement): Promise<Disbursement> => {
        return apiService.post<Disbursement>(DISBURSEMENT_ENDPOINT_CREATE, payload);
    },

    delete: (id: string): Promise<void> => {
        return apiService.delete<void>(`${DISBURSEMENT_ENDPOINT_DELETE}/${id}`);
    },
};

export default DisbursementService;