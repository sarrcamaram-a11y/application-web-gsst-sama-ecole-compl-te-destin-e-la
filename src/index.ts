import { DurableObject } from "cloudflare:workers";
import { Hono } from "hono";

export class App extends DurableObject {
  private app = new Hono();

  constructor(state: DurableObjectState, env: any) {
    super(state, env);
    
    this.app.get("/api/health", (c) => c.json({ status: "ok" }));
    
    // Mock Auth
    this.app.post("/api/auth/login", async (c) => {
      const { email, password } = await c.req.json();
      // Mock logic: check roles
      if (email.includes("directeur")) return c.json({ role: "directeur", user: "M. le Directeur" });
      if (email.includes("comptable")) return c.json({ role: "comptable", user: "M. le Comptable" });
      if (email.includes("secretaire")) return c.json({ role: "secretaire", user: "Mme la Secrétaire" });
      if (email.includes("formateur")) return c.json({ role: "formateur", user: "M. le Formateur" });
      return c.json({ role: "directeur", user: "Admin" }); // Default for demo
    });

    // Simple Data APIs
    this.app.get("/api/stats", (c) => {
      return c.json({
        students: 450,
        attendance: 92,
        payments: 12500000,
        unpaid: 3200000,
        staff: 35,
        occupancy: 85
      });
    });
  }

  async fetch(request: Request) {
    return this.app.fetch(request);
  }
}
