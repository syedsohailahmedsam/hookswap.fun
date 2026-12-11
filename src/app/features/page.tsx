export default function FeaturesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Features</h1>
      <ul className="space-y-4 text-gray-300">
        <li>Uniswap V4 style hooks and launchpad</li>
        <li>Bonding curve tokens with graduation</li>
        <li>Instant V3 / V4 factories</li>
        <li>NFT income markets and Hooker NFTs</li>
        <li>Fee routers and dust sweepers</li>
        <li>Multi-chain bridging (LayerZero, Stargate, LiFi)</li>
        <li>Open source under MIT</li>
      </ul>
    </div>
  );
}
