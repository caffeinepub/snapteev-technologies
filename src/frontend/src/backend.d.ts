import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Lead {
    name: string;
    message: string;
    business: string;
    phone: string;
}
export interface backendInterface {
    getLeads(secretAdminCode: string): Promise<Array<Lead>>;
    submitLead(name: string, phone: string, business: string, message: string): Promise<void>;
}
