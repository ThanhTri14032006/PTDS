import { AccountType, Gender, Relationship, ResidenceStatus, Ethnicity } from '../types/enums';

// Data passed as props to the root component
export const mockRootProps = {
  households: [
    {
      id: "1",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: [
        {
          id: "1",
          name: "Nguyễn Văn A",
          cccd: "0123456789",
          relationship: Relationship.HEAD,
          isHead: true,
          gender: Gender.MALE,
          dateOfBirth: new Date("1980-01-01"),
          ethnicity: Ethnicity.KINH,
          occupation: "Nông nghiệp",
          phoneNumber: "0123456789",
          residenceStatus: ResidenceStatus.PRESENT
        },
        {
          id: "2",
          name: "Nguyễn Văn A",
          cccd: "0123456789",
          relationship: Relationship.CHILD,
          isHead: false,
          gender: Gender.MALE,
          dateOfBirth: new Date("2005-05-15"),
          ethnicity: Ethnicity.KINH,
          occupation: "Học sinh",
          phoneNumber: "0987654321",
          residenceStatus: ResidenceStatus.PRESENT
        }
      ]
    },
    {
      id: "2",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    },
    {
      id: "3",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    },
    {
      id: "4",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    },
    {
      id: "5",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    },
    {
      id: "6",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    },
    {
      id: "7",
      headOfHouseholdName: "Nguyễn Văn A",
      cccd: "0123456789",
      sbt: "0123456789",
      address: "123 đường 123",
      registrationDate: new Date("2025-02-18"),
      hamlet: "Ấp 1" as const,
      members: []
    }
  ],
  currentUser: {
    username: "ADMIN",
    accountType: AccountType.CAKV
  }
};