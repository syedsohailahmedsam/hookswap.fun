/** Typed access to deployments/*.json addresses. */
export type DeployedAddresses = Record<string, `0x${string}`>;

export function getDeployed(_chainId: number): DeployedAddresses {
  return {};
}
