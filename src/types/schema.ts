import type { AccountType, Gender, Relationship, ResidenceStatus, ResidenceType, Ethnicity, HousingType } from './enums';

// Props types (data passed to components)
export interface HouseholdMember {
  id: string;
  name: string;
  cccd: string;
  relationship: Relationship;
  isHead: boolean;
  gender: Gender;
  dateOfBirth: Date;
  ethnicity: Ethnicity;
  occupation: string;
  phoneNumber: string;
  residenceStatus: ResidenceStatus;
}

export interface Household {
  id: string;
  headOfHouseholdName: string;
  cccd: string;
  sbt: string;
  address: string;
  registrationDate: Date;
  hamlet: string;
  members: HouseholdMember[];
}

export interface User {
  username: string;
  accountType: AccountType;
}

export interface RootProps {
  households: Household[];
  currentUser: User;
}

// Store types (global state data)
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  error: string | null;
}

export interface HouseholdState {
  households: Household[];
  selectedHousehold: Household | null;
  filters: {
    name: string;
    cccd: string;
    sbt: string;
    hamlet: string;
    address: string;
  };
  pagination: {
    page: number;
    rowsPerPage: number;
    totalRows: number;
  };
}

export interface UIState {
  isAddHouseholdModalOpen: boolean;
  isAddMemberModalOpen: boolean;
  isDeleteDialogOpen: boolean;
  isErrorDialogOpen: boolean;
  errorMessage: string;
  selectedMemberId: string | null;
}

// Query types (API response data)
export interface LoginResponse {
  success: boolean;
  user?: User;
  error?: string;
}

export interface HouseholdListResponse {
  households: Household[];
  totalCount: number;
}

export interface HouseholdDetailResponse {
  household: Household;
}

export interface CreateHouseholdRequest {
  residenceType: ResidenceType;
  housingType: HousingType;
  hamlet: string;
  headOfHousehold: {
    name: string;
    relationship: Relationship;
    gender: Gender;
    dateOfBirth: Date;
    cccd: string;
    ethnicity: Ethnicity;
    occupation: string;
    permanentAddress: string;
    currentAddress: string;
    phoneNumber: string;
    residenceStatus: ResidenceStatus;
    residenceDuration: string;
  };
}

export interface CreateMemberRequest {
  householdId: string;
  name: string;
  relationship: Relationship;
  gender: Gender;
  dateOfBirth: Date;
  cccd: string;
  ethnicity: Ethnicity;
  occupation: string;
  permanentAddress: string;
  currentAddress: string;
  phoneNumber: string;
  residenceStatus: ResidenceStatus;
}

export interface DeleteMemberResponse {
  success: boolean;
  message?: string;
}