export const business = {
  name: "Jagath Sports Massage Center",
  shortName: "Jagath",
  phoneDisplay: "077 890 3189",
  phoneLink: "+94778903189",
  whatsappNumber: "94778903189",
  location: "Pelena, Weligama, Sri Lanka",
  instagramUrl: "",
  facebookUrl: "",
  googleBusinessProfileUrl: "",
  googleReviewUrl: "",
  googleMapsUrl: "",
  googleMapsEmbedUrl: "",
  openingHours: "",
  customerVideoPermissionConfirmed: false,
};

export const defaultBookingMessage =
  "Hello! I am interested in booking a sports massage session. Could you please provide information about available treatments, prices and appointment times?";

export function whatsappLink(message = defaultBookingMessage) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function serviceBookingMessage(serviceName: string, duration?: string) {
  const selectedTreatment = duration ? `${serviceName} (${duration})` : serviceName;
  return `Hello! I am interested in booking ${selectedTreatment}. Could you please provide the available appointment times and booking details?`;
}

export const googleMapsSearchUrl =
  "https://www.google.com/maps/search/?api=1&query=Jagath+Sports+Massage+Center+Pelena+Weligama+Sri+Lanka";
