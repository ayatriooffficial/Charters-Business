export const admissions = {
  telephone: "+919810204292",
  email: "admission@chartersunion.com",
};

export const officeEmail = "info@chartersunion.com";

export const offices = {
  kolkata: {
    city: "Kolkata",
    street: "8 Camac Street, Circus Avenue",
    region: "West Bengal",
    postalCode: "700017",
  },
};

export const formatIndianPhone = (telephone: string) =>
  telephone.replace(/^\+91/, "+91 ");

export const formatOfficeAddress = ({ street, city, postalCode }: (typeof offices)[keyof typeof offices]) =>
  `${street}, ${city} ${postalCode}`;
