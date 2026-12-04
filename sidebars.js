module.exports = {
  mainSidebar: [
    {
      type: "doc",
      id: "main/intro",
    },
    {
      type: "doc",
      id: "main/releases",
    },
    {
      type: "category",
      label: "1. User Manual",
      collapsed: false,
      items: [
        "main/user_manual/starting-scenario",
        "main/user_manual/interface",
        "main/user_manual/developing-scenario",
        {
          "Managing your scenarios": [
            "main/user_manual/managing-scenarios/my-scenarios-menu",
            "main/user_manual/managing-scenarios/scenario-info",
            "main/user_manual/managing-scenarios/scenario-history",
            "main/user_manual/managing-scenarios/scenario-manage-access"
          ]
        },
        "main/user_manual/model-versions"
      ],
    },
    {
      type: "category",
      label: "2. How the ETM calculates",
      collapsed: false,
      items: [
        "main/how-the-etm-calculates/introduction",
        "main/how-the-etm-calculates/from-data-to-scenario",
        "main/how-the-etm-calculates/annual-and-hourly-calculations",
        "main/how-the-etm-calculates/useful-final-primary-energy",
      ],
    },
    {
      type: "category",
      label: "3. Detailed information",
      collapsed: false,
      items: [
        {
          Dashboard: [
            "main/dashboard",
            "main/primary-energy",
            "main/import-calculations",
            "main/cost-dashboard",
            "main/renewability",
          ],
        },
        {
          Demand: [
            "main/demand",
            "main/heat-built-environment",
            "main/non-road-mobile-machinery"
          ],
        },
        {
          Supply: [
            "main/supply",
            "main/balancing-demand",
            "main/hydrogen",
            "main/liquid-fuels",
            "main/biomass"
          ],
        },
        {
          Flexibility: [
            "main/flexibility",
            {
              Electricity: [
                "main/electricity-conversion",
                "main/electricity-storage",
                "main/hybrid-offshore-wind",
                "main/battery-forecasting",
                "main/loss-of-load-expectation",
                "main/network",
              ],
            },
            {
              Heat: [
                "main/heat-networks",
                "main/heat-pumps",
                "main/residual-heat-industry"
              ],
            },
            "main/profiles",
            "main/weather-conditions",
            "main/outdoor-temperature",
          ],
        },
        {
          Emissions: [
            "main/co2-main-principles",
            "main/co2-emission-factors",
            "main/greenhouse-gases",
            "main/co2-1990-emissions",
            "main/co2-biomass",
            "main/co2-ccus",
            "main/co2-negative-emissions",
            "main/co2-overview-per-sector",
            "main/emissions-footprint",
            "main/direct-emissions"
          ],
        },
        {
          Costs: [
            "main/cost-main-principles",
            "main/merit-order",
            "main/cost-overview-per-sector",
            "main/cost-methods",
            "main/cost-wacc",
            "main/heat-infrastructure-costs",
            "main/cost-insulation-costs",
            "main/costs-imported-electricity",
            "main/economic-viability",
          ],
        },
        {
          Results: ["main/factsheet"],
        },
      ],
    },
    {
      type: "category",
      label: "4. Data Sources",
      collapsed: true,
      items: [
        "main/data-sources-regions",
        "main/data-sources-local"
      ],
    },
    {
      type: "doc",
      id: "main/PyETM/introduction",
      label: "5. PyETM",
    },
    {
      type: "link",
      label: "6. For Contributors",
      href: "/contrib/intro",
    },
    {
      type: "link",
      label: "7. API Reference",
      href: "/api/intro",
    },
    {
      type: "category",
      label: "8. External Models",
      collapsed: true,
      items: ["main/external-coupling"],
    },
  ],
  contribSidebar: [
    { type: "link", href: "/", label: "← Documentation home" },
    {
      type: "category",
      label: "For Contributors",
      collapsed: false,
      items: ["contrib/intro", "contrib/running-with-docker"],
    },
    {
      type: "category",
      label: "Model features",
      collapsed: false,
      items: [
        "contrib/graph-components",
        "contrib/inputs",
        "contrib/built-environment-inputs-priority",
        "contrib/molecules",
        "contrib/waste-outputs",
        "contrib/gql",
        "contrib/recursive-methods",
        "contrib/direct-emissions-method"
      ],
    },
    {
      type: "category",
      label: "Hourly calculations",
      collapsed: false,
      items: [
        "contrib/always-on-battery-parks",
        "contrib/hybrid-offshore-hub",
        "contrib/load-shifting",
        "contrib/user-curves",
      ],
    },
    {
      type: "category",
      label: "Charts",
      collapsed: true,
      items: ["contrib/charts/category-bar"],
    },
    {
      type: "category",
      label: "Dataset initialization",
      collapsed: true,
      items: [
        "contrib/fever-heat-initialization"
      ],
    },
    {
      type: "category",
      label: "Dataset manager",
      collapsed: true,
      items: [
        "contrib/dataset-manager/data-migrations"
      ],
    },
    {
      type: "category",
      label: "Adding new features",
      collapsed: true,
      items: [
        "contrib/authoring-texts",
        "contrib/authoring-docs",
        "contrib/authoring-slider-texts",
        "contrib/authoring-gqueries",
        "contrib/authoring-tests",
        "contrib/authoring-releases"
      ]
    },
  ],
  apiSidebar: [
    { type: "link", href: "/", label: "← Documentation home" },
    {
      type: "category",
      label: "API Reference",
      collapsed: false,
      items: ["api/intro", "api/authentication", "api/changelog"],
    },
    {
      type: "category",
      label: "API v4",
      collapsed: false,
      items: [
        "api/v4/overview",
        {
          type: "category",
          label: "Scenario Endpoints",
          collapsed: true,
          items: [
            "api/v4/scenarios",
            "api/v4/custom-curves",
            "api/v4/forecast-storage-order",
            "api/v4/heat-network-order",
            "api/v4/inputs",
            "api/v4/nodes",
            "api/v4/merit",
            "api/v4/exports",
            "api/v4/version-tag",
            "api/v4/users",
          ],
        },
        {
          type: "category",
          label: "Other Endpoints",
          collapsed: true,
          items: ["api/v4/collections"],
        },
      ],
    },
    {
      type: "category",
      label: "API v3",
      collapsed: false,
      items: [
        "api/v3/overview",
        {
          type: "category",
          label: "Scenario Endpoints",
          collapsed: true,
          items: [
            "api/scenarios",
            "api/custom-curves",
            "api/flexibility-order",
            "api/forecast-storage-order",
            "api/heat-network-order",
            "api/inputs",
            "api/nodes",
            "api/merit",
            "api/exports",
            "api/gqueries",
            "api/version-tag",
            "api/interpolation",
          ],
        },
        {
          type: "category",
          label: "Other Endpoints",
          collapsed: true,
          items: ["api/areas", "api/saved-scenarios", "api/collections"],
        },
      ],
    },
  ],
};
