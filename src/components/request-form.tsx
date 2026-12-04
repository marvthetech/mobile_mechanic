"use client";

import { useRef, useState, type FormEvent } from "react";
import { repairApi } from "@/lib/api-client";
import { serviceCodes, services, type ServiceCode } from "@/lib/catalog";
import { requestSchema, type Receipt } from "@/lib/contracts";

export function RequestForm({ initialService }: { initialService?: ServiceCode }) {
  const submission = useRef<{ key: string; payload: string } | null>(null);
  const locked = useRef(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const payload = JSON.stringify(fields);
    if (submission.current?.payload !== payload) submission.current = { key: crypto.randomUUID(), payload };
    const input = requestSchema.safeParse({ ...fields, submissionId: submission.current.key });
    if (!input.success) {
      setMessage(input.error.issues.map(issue => String(issue.path[0]) + " — " + issue.message).join(" "));
      return;
    }
    locked.current = true;
    setPending(true);
    setMessage("");
    try {
      setReceipt(await repairApi.createRequest(input.data));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to submit. Please try again.");
    } finally {
      locked.current = false;
      setPending(false);
    }
  }

  if (receipt) return <section role="status" className="form-panel"><h2>Request received</h2>
    <p>Marvin will follow up by email to discuss availability.</p><p>Reference <code>{receipt.id}</code></p></section>;
  return <form onSubmit={submit} className="form-panel">
    <fieldset disabled={pending}><legend className="sr-only">Service and contact details</legend>
      <label>Service<select name="service" defaultValue={initialService ?? ""} required>
        <option value="" disabled>Select a service</option>
        {serviceCodes.map(code => <option key={code} value={code}>{services[code].name}</option>)}
      </select></label>
      <label>Vehicle year, make, and model<input name="vehicle" maxLength={120} required placeholder="2018 Honda Accord" /></label>
      <label>Service city<input name="city" autoComplete="address-level2" maxLength={100} required /></label>
      <label>Full name<input name="fullName" autoComplete="name" maxLength={100} required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <button className="button" type="submit">{pending ? "Sending…" : "Send request"}</button>
    </fieldset><p role="alert">{message}</p>
  </form>;
}
