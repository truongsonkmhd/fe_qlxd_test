import {
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
} from "firebase/firestore"
import { db } from "../FirebaseConfig"
import {
    DisbursementItem,
    Disbursement,
    PlanItem,
    DisbursementPlanGeneral,
    DisbursementPlanForProject,
} from "@/types/disbursement"

// ------------------ Collections ------------------
const disbursementRequestCollection = collection(db, "disbursement_requests")
const disbursementPlanCollection = collection(db, "disbursement_plans")
const disbursementPlanOnlyProjectCollection = collection(db, "disbursement_plan_only_project")

// ------------------ DISBURSEMENT PLAN ------------------
export const getAllPlans = async (): Promise<DisbursementPlanGeneral[]> => {
    const data = await getDocs(disbursementPlanCollection)
    return data.docs.map((d) => ({ ...d.data(), id: d.id } as DisbursementPlanGeneral))
}

export const addPlan = async (newPlan: Omit<DisbursementPlanGeneral, "id">) => {
    await addDoc(disbursementPlanCollection, newPlan)
}

export const updatePlan = async (id: string, updated: Partial<DisbursementPlanGeneral>) => {
    const planDoc = doc(db, "disbursement_plans", id)
    await updateDoc(planDoc, updated)
}

export const deletePlan = async (id: string) => {
    const planDoc = doc(db, "disbursement_plans", id)
    await deleteDoc(planDoc)
}

// ------------------ DISBURSEMENT PLANOnly project ------------------
export const getAllPlanOnlyProject = async (): Promise<DisbursementPlanForProject[]> => {
    const data = await getDocs(disbursementPlanOnlyProjectCollection)
    return data.docs.map((d) => ({ ...d.data(), id: d.id } as DisbursementPlanForProject))
}

export const addPlanOnlyProject = async (newPlan: Omit<DisbursementPlanForProject, "id">) => {
    await addDoc(disbursementPlanOnlyProjectCollection, newPlan)
}

export const updatePlanOnlyProject = async (id: string, updated: Partial<DisbursementPlanForProject>) => {
    const planDoc = doc(db, "disbursement_plan_only_project", id)
    await updateDoc(planDoc, updated)
}

export const deletePlanOnlyProject = async (id: string) => {
    const planDoc = doc(db, "disbursement_plan_only_project", id)
    await deleteDoc(planDoc)
}

// ------------------ DISBURSEMENT REQUEST ------------------
export const getAllRequests = async (): Promise<Disbursement[]> => {
    const data = await getDocs(disbursementRequestCollection)
    return data.docs.map((d) => ({ ...d.data(), id: d.id } as Disbursement))
}

export const addRequest = async (newReq: Omit<Disbursement, "id">) => {
    await addDoc(disbursementRequestCollection, newReq)
}

export const updateRequest = async (id: string, updated: Partial<Disbursement>) => {
    const reqDoc = doc(db, "disbursement_requests", id)
    await updateDoc(reqDoc, updated)
}

export const deleteRequest = async (id: string) => {
    const reqDoc = doc(db, "disbursement_requests", id)
    await deleteDoc(reqDoc)
}
