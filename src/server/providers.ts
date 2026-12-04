// TODO: Integrate provider when deposits are introduced.
export interface DepositProvider {
  createCheckout(input: { requestId: string; amountCents: number; currency: "USD" }): Promise<{ checkoutUrl: string }>;
}

// TODO: Integrate provider when staff access is introduced.
export interface StaffIdentityProvider {
  identify(request: Request): Promise<{ staffId: string } | null>;
}

// TODO: Integrate provider when customer notifications are introduced.
export interface NotificationProvider {
  send(message: { channel: "sms" | "email"; recipient: string; body: string }): Promise<{ messageId: string }>;
}
