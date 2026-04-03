import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Mobile = string;
export interface UserProfile {
    name: string;
}
export interface User {
    id: bigint;
    fullName: string;
    email?: string;
    mobile: Mobile;
    registrationTime: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimFirstAdmin(): Promise<{ __kind__: "ok" } | { __kind__: "err"; err: string }>;
    getAllUsers(): Promise<Array<User>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getTodaysUserCount(): Promise<bigint>;
    getTodaysUsers(): Promise<Array<User>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    hasAnyAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    registerUser(fullName: string, mobile: Mobile, email: string | null): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchUsers(searchText: string): Promise<Array<User>>;
    totalUsers(): Promise<bigint>;
    usersByDateRange(startTime: bigint, endTime: bigint): Promise<Array<User>>;
}
