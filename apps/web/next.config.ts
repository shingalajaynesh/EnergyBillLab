import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['pg'],
  transpilePackages: [
    '@energy-bill-lab/database',
    '@energy-bill-lab/design-system',
    'antd',
    '@ant-design/icons',
    '@ant-design/cssinjs',
    '@ant-design/nextjs-registry',
  ],
  // eslint-disable-next-line @typescript-eslint/require-await
  async redirects() {
    return [
      {
        source: '/tools/electricity-bill-analyzer',
        destination: '/electricity-bill-analyzer',
        permanent: true,
      },
      {
        source: '/cookie-policy',
        destination: '/cookies',
        permanent: true,
      },
      {
        source: '/insights/category',
        destination: '/insights',
        permanent: true,
      },
      {
        source: '/natural-gas',
        destination: '/natural-gas-rates',
        permanent: true,
      },
      // Archived overlapping Insights (December 2026 AdSense content remediation)
      {
        source: '/insights/august-2026-state-residential-electricity-price-spread-benchmark',
        destination: '/research/us-residential-electricity-rate-report',
        permanent: true,
      },
      {
        source: '/insights/august-2026-summer-thermostat-setting-cooling-cost-benchmark',
        destination: '/guides/should-you-turn-off-the-air-conditioner-when-away',
        permanent: true,
      },
      {
        source: '/insights/august-2026-rooftop-solar-nem-3-net-billing-export-value-benchmark',
        destination: '/guides/how-net-metering-affects-your-electric-bill',
        permanent: true,
      },
      // Insight consolidation (December 15, 2026): dated duplicates retired into stronger pages
      {
        source: '/insights/may-2026-heat-pump-water-heater-savings-benchmark',
        destination: '/insights/tankless-vs-tank-vs-heat-pump-water-heater-cost',
        permanent: true,
      },
      {
        source: '/insights/august-2026-natural-gas-vs-electric-heating-cost-per-mmbtu-benchmark',
        destination: '/tools/heating-fuel-comparator',
        permanent: true,
      },
      {
        source: '/insights/august-2026-home-appliance-operating-cost-hierarchy-benchmark',
        destination: '/guides/how-much-electricity-do-household-appliances-use',
        permanent: true,
      },
      {
        source: '/insights/august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark',
        destination: '/guides/how-much-electricity-does-a-ductless-mini-split-use',
        permanent: true,
      },
      {
        source: '/insights/may-2026-rooftop-solar-generation-retail-savings-benchmark',
        destination: '/guides/how-net-metering-affects-your-electric-bill',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
        destination: '/guides/how-much-electricity-does-a-ceiling-fan-use',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-time-of-use-peak-rate-spread-appliance-load-shifting-benchmark',
        destination: '/guides/what-is-a-time-of-use-electricity-rate',
        permanent: true,
      },
      {
        source: '/insights/may-2026-residential-electricity-price-bill-impact',
        destination: '/research/us-residential-electricity-rate-report',
        permanent: true,
      },
      {
        source: '/insights/august-2026-census-division-residential-electricity-rate-breakdown',
        destination: '/research/us-residential-electricity-rate-report',
        permanent: true,
      },
      {
        source: '/insights/may-2026-cooling-demand-residential-sales',
        destination: '/research/us-residential-electricity-rate-report',
        permanent: true,
      },
      {
        source: '/insights/april-2026-residential-natural-gas-price-heating-cost',
        destination: '/natural-gas-rates',
        permanent: true,
      },
      {
        source: '/insights/may-2026-residential-natural-gas-price-off-season-bill-impact',
        destination: '/natural-gas-rates',
        permanent: true,
      },
      // Insight slug cleanup (December 15, 2026): dated '-benchmark' slugs replaced with plain URLs
      {
        source: '/insights/august-2026-whole-house-fan-vs-central-ac-cooling-cost-benchmark',
        destination: '/insights/whole-house-fan-vs-central-ac-cost',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-electric-tankless-vs-storage-vs-heat-pump-water-heater-cost-benchmark',
        destination: '/insights/tankless-vs-tank-vs-heat-pump-water-heater-cost',
        permanent: true,
      },
      {
        source: '/insights/august-2026-ev-vs-gas-car-fuel-cost-per-100-miles-benchmark',
        destination: '/insights/ev-vs-gas-car-cost-per-100-miles',
        permanent: true,
      },
      {
        source: '/insights/august-2026-hot-tub-electricity-consumption-operating-cost-benchmark',
        destination: '/insights/hot-tub-electricity-cost',
        permanent: true,
      },
      {
        source: '/insights/august-2026-induction-vs-electric-vs-gas-cooktop-energy-cost-benchmark',
        destination: '/insights/induction-vs-electric-vs-gas-cooktop-cost',
        permanent: true,
      },
      {
        source: '/insights/august-2026-heat-pump-auxiliary-heat-strip-cost-benchmark',
        destination: '/insights/heat-pump-auxiliary-heat-cost',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-electric-water-heater-standby-loss-temperature-setpoint-benchmark',
        destination: '/insights/water-heater-temperature-setting-standby-loss',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-home-battery-storage-usable-capacity-round-trip-efficiency-benchmark',
        destination: '/insights/home-battery-round-trip-efficiency',
        permanent: true,
      },
      // Consolidated thin/overlapping guides (December 2026 AdSense content remediation)
      {
        source: '/guides/how-much-electricity-does-a-laptop-use',
        destination: '/guides/how-much-electricity-do-household-appliances-use',
        permanent: true,
      },
      {
        source: '/guides/how-much-electricity-does-a-television-use',
        destination: '/guides/how-much-electricity-do-household-appliances-use',
        permanent: true,
      },
      {
        source: '/guides/how-much-electricity-does-a-microwave-use',
        destination: '/guides/how-much-electricity-do-household-appliances-use',
        permanent: true,
      },
      {
        source: '/guides/how-much-electricity-does-an-air-fryer-use',
        destination: '/guides/how-much-electricity-do-household-appliances-use',
        permanent: true,
      },
      {
        source: '/guides/peak-vs-off-peak-electricity-hours-explained',
        destination: '/guides/what-is-a-time-of-use-electricity-rate',
        permanent: true,
      },
      {
        source: '/guides/how-much-electricity-does-a-portable-air-conditioner-use',
        destination: '/guides/how-much-electricity-does-a-window-air-conditioner-use',
        permanent: true,
      },
      // Consolidated Appliance Insights (HTTP 308 Permanent Redirects to Canonical Guides via permanent: true)
      {
        source: '/insights/august-2026-electric-clothes-dryer-kwh-operating-cost-benchmark',
        destination: '/guides/how-much-does-it-cost-to-run-an-electric-clothes-dryer',
        permanent: true,
      },
      {
        source: '/insights/august-2026-refrigerator-kwh-annual-operating-cost-benchmark',
        destination: '/guides/how-much-electricity-does-a-refrigerator-use',
        permanent: true,
      },
      {
        source: '/insights/august-2026-central-air-conditioner-seer2-cooling-cost-benchmark',
        destination: '/guides/how-much-electricity-does-central-air-conditioning-use',
        permanent: true,
      },
      {
        source: '/insights/august-2026-portable-electric-space-heater-operating-cost-benchmark',
        destination: '/guides/how-much-does-it-cost-to-run-a-space-heater',
        permanent: true,
      },
      {
        source: '/insights/august-2026-swimming-pool-pump-kwh-operating-cost-benchmark',
        destination: '/guides/how-much-does-it-cost-to-run-a-pool-pump',
        permanent: true,
      },
      {
        source: '/insights/august-2026-electric-dehumidifier-kwh-operating-cost-benchmark',
        destination: '/guides/how-much-does-it-cost-to-run-a-dehumidifier',
        permanent: true,
      },
      {
        source: '/insights/august-2026-window-air-conditioner-wattage-operating-cost-benchmark',
        destination: '/guides/how-much-electricity-does-a-window-air-conditioner-use',
        permanent: true,
      },
      {
        source: '/insights/august-2026-electric-dishwasher-kwh-operating-cost-benchmark',
        destination: '/guides/how-much-electricity-does-a-dishwasher-use',
        permanent: true,
      },
      {
        source: '/insights/august-2026-electric-clothes-washer-kwh-operating-cost-benchmark',
        destination: '/guides/how-much-electricity-does-a-washing-machine-use',
        permanent: true,
      },
      {
        source:
          '/insights/august-2026-vampire-power-phantom-load-standby-electricity-cost-benchmark',
        destination: '/guides/what-is-vampire-power-and-how-much-does-it-cost',
        permanent: true,
      },
      {
        source: '/insights/may-2026-ev-home-charging-cost-benchmark',
        destination: '/guides/how-much-does-it-cost-to-charge-an-ev-at-home',
        permanent: true,
      },
      {
        source: '/insights/august-2026-ev-home-charging-efficiency-losses-benchmark',
        destination: '/guides/how-much-does-it-cost-to-charge-an-ev-at-home',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
