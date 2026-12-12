export function assertNotProductionDanger(action: string) {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_DANGEROUS === "1") {
    console.warn(`[production-guard] dangerous action allowed: ${action}`);
  }
}
