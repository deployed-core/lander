import { isSupportedCountry, parsePhoneNumberFromString } from "libphonenumber-js/min";

export const interests = [
  "Convert more enquiries into appointments",
  "Reduce administrative costs",
  "Respond to patients faster",
  "Improve patient follow-ups",
  "Spend less time on documentation",
  "Track patient progress between visits",
  "Serve more patients with my current team",
  "I'm unsure where to start",
];

export const sizes = ["1–10", "11–50", "51–100", "101–500", "500+"];

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return { error: "Invalid form data." };
  const data = input as Record<string, unknown>;
  const field = (key: string) => typeof data[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const organisation = field("organisation");
  const size = field("size");
  const email = field("email");
  const country = field("country");
  const number = field("phone");

  if (!Array.isArray(data.interests) || !data.interests.length ||
      data.interests.length > interests.length ||
      !data.interests.every((item) => interests.includes(item))) {
    return { error: "Select at least one AI goal.", field: "interests" };
  }
  if (!name || name.length > 100 || /[\r\n]/.test(name)) {
    return { error: "Enter your full name.", field: "name" };
  }
  if (!organisation || organisation.length > 160 || /[\r\n]/.test(organisation)) {
    return { error: "Enter your clinic or organisation.", field: "organisation" };
  }
  if (!sizes.includes(size)) return { error: "Select your organisation size.", field: "size" };
  if (!isSupportedCountry(country) || !/^\+?[\d ()-]{5,30}$/.test(number)) {
    return { error: "Check your country code and phone number.", field: "phone" };
  }
  const phone = parsePhoneNumberFromString(number, country);
  if (!phone?.isPossible()) {
    return { error: "Enter a valid phone number including the area code.", field: "phone" };
  }
  if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return { error: "Enter a valid email address.", field: "email" };
  }
  return {
    enquiry: {
      name, organisation, size, email,
      phone: phone.formatInternational(),
      interests: Array.from(new Set<string>(data.interests)),
    },
  };
}
