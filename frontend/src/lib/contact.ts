export const admissions = {
  telephone: "+919810204292",
  email: "info.chartersunion@gmail.com",
};

export const officeEmail = "info@chartersunion.com";

export const offices = {
  kolkata: {
    city: "Kolkata",
    street: "3rd Floor, Shantiniketan Building, 8 Camac Street",
    region: "West Bengal",
    postalCode: "700017",
    telephone: "+918910204292",
  },
};

export const formatIndianPhone = (telephone: string) =>
  telephone.replace(/^\+91/, "+91 ");

export const formatOfficeAddress = ({ street, city, postalCode }: (typeof offices)[keyof typeof offices]) =>
  `${street}, ${city} ${postalCode}`;
