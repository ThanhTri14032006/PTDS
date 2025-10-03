import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  LoginResponse,
  HouseholdListResponse,
  HouseholdDetailResponse,
  CreateHouseholdRequest,
  CreateMemberRequest,
  DeleteMemberResponse,
  Household,
  HouseholdMember
} from '../types/schema';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const householdApi = createApi({
  reducerPath: 'householdApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  tagTypes: ['Households', 'HouseholdDetail'],
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, { username: string; password: string }>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials
      }),
      transformResponse: (response: any) => {
        if (response.token) {
          localStorage.setItem('auth_token', response.token);
        }
        return response;
      }
    }),
    
    getHouseholds: builder.query<HouseholdListResponse, {
      page: number;
      rowsPerPage: number;
      filters: Record<string, string>;
    }>({
      query: ({ page, rowsPerPage, filters }) => {
        const params = new URLSearchParams({
          page: page.toString(),
          rowsPerPage: rowsPerPage.toString(),
          ...filters
        });
        return `/households?${params}`;
      },
      providesTags: ['Households']
    }),
    
    getHouseholdDetail: builder.query<HouseholdDetailResponse, string>({
      query: (householdId) => `/households/${householdId}`,
      providesTags: (result, error, id) => [{ type: 'HouseholdDetail', id }]
    }),
    
    createHousehold: builder.mutation<Household, CreateHouseholdRequest>({
      query: (data) => ({
        url: '/households',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['Households']
    }),
    
    createMember: builder.mutation<HouseholdMember, CreateMemberRequest>({
      query: (data) => ({
        url: '/members',
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'HouseholdDetail', id: arg.householdId }
      ]
    }),
    
    deleteMember: builder.mutation<DeleteMemberResponse, { householdId: string; memberId: string }>({
      query: ({ memberId }) => ({
        url: `/members/${memberId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'HouseholdDetail', id: arg.householdId }
      ]
    })
  })
});

export const {
  useLoginMutation,
  useGetHouseholdsQuery,
  useGetHouseholdDetailQuery,
  useCreateHouseholdMutation,
  useCreateMemberMutation,
  useDeleteMemberMutation
} = householdApi;