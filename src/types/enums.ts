// Enums for the citizen household management system

export enum AccountType {
  CAKV = "CAKV",
  ANCSKV = "ANCSKV"
}

export enum Gender {
  MALE = "Nam",
  FEMALE = "Nữ"
}

export enum ResidenceType {
  PERMANENT = "Thường trú",
  TEMPORARY = "Tạm trú"
}

export enum ResidenceStatus {
  PRESENT = "Có mặt",
  ABSENT = "Vắng mặt"
}

export enum Relationship {
  HEAD = "Chủ hộ",
  SPOUSE = "Vợ/Chồng",
  CHILD = "Con",
  PARENT = "Cha/Mẹ",
  SIBLING = "Anh/Chị/Em",
  OTHER = "Khác"
}

export enum HousingType {
  HOUSE = "Nhà riêng",
  APARTMENT = "Chung cư",
  RENTAL = "Nhà thuê"
}

export enum Ethnicity {
  KINH = "Kinh",
  TDAY = "Tày",
  THAI = "Thái",
  MUONG = "Mường",
  KHMER = "Khmer",
  HOA = "Hoa",
  OTHER = "Khác"
}