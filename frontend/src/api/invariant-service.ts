import { caseForge } from "./caseforge-axios";

class InvariantService {
  static async getPolicy() {
    const { data } = await caseForge.get("/api/security/policy");
    return data.policy;
  }

  static async getRiskSeverity() {
    const { data } = await caseForge.get("/api/security/settings");
    return data.RISK_SEVERITY;
  }

  static async getTraces() {
    const { data } = await caseForge.get("/api/security/export-trace");
    return data;
  }

  static async updatePolicy(policy: string) {
    await caseForge.post("/api/security/policy", { policy });
  }

  static async updateRiskSeverity(riskSeverity: number) {
    await caseForge.post("/api/security/settings", {
      RISK_SEVERITY: riskSeverity,
    });
  }
}

export default InvariantService;
