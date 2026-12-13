import { certificates, type Certificate } from "@/data/certificates";

export function getPublishedCertificates(): Certificate[] {
  return certificates.filter((c) => c.published);
}
