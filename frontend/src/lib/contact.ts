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
    telephone: "+918910204292",
  },
  bangalore: {
    city: "Bangalore",
    street: "1st Floor, No 1, 4th Cross Road off Sarjapur Road, Kasavanahalli Village, Marathahalli",
    region: "Karnataka",
    postalCode: "560035",
    telephone: "+918910204292",
  },
};

export const formatIndianPhone = (telephone: string) =>
  telephone.replace(/^\+91/, "+91 ");

export const formatOfficeAddress = ({ street, city, postalCode }: (typeof offices)[keyof typeof offices]) =>
  `${street}, ${city} ${postalCode}`;
