export const serviceCodes = ["brake_service", "tune_up", "basic_engine_repair", "pre_purchase_inspection"] as const;
export type ServiceCode = typeof serviceCodes[number];

export const services = {
  brake_service: { name: "Brake Service", detail: "Brake noise, worn pads, and concerns about stopping performance." },
  tune_up: { name: "Tune-Ups", detail: "Vehicle-specific maintenance for smoother starts and everyday driving." },
  basic_engine_repair: { name: "Basic Engine Repair", detail: "Help identifying and repairing common engine problems." },
  pre_purchase_inspection: { name: "Pre-Purchase Inspections", detail: "A mechanic’s assessment of a used vehicle before you buy." }
} satisfies Record<ServiceCode, { name: string; detail: string }>;
