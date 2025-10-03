import type { Gender, Relationship, ResidenceStatus, ResidenceType, Ethnicity } from '../types/enums';

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const dateStr = formatDate(d);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes} ${dateStr}`;
};

export const formatGender = (gender: Gender): string => {
  return gender;
};

export const formatRelationship = (relationship: Relationship): string => {
  return relationship;
};

export const formatResidenceStatus = (status: ResidenceStatus): string => {
  return status;
};

export const formatResidenceType = (type: ResidenceType): string => {
  return type;
};

export const formatEthnicity = (ethnicity: Ethnicity): string => {
  return ethnicity;
};

export const formatPhoneNumber = (phone: string): string => {
  return phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
};