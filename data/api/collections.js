const idParam = {
  name: "id",
  type: "number",
  description: "the ID of the collection",
};

export default {
  index: {
    endpoint: "/api/v3/collections",
    method: "GET",
    token: { scopes: ["scenarios:read"] },
  },
  show: {
    endpoint: "/api/v3/collections/{id}",
    method: "GET",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:read"], type: "optional" },
  },
  create: {
    endpoint: "/api/v3/collections",
    method: "POST",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "what to call the collection",
        required: true,
      },
      {
        name: "scenario_ids",
        type: "[]number",
        description:
          "the IDs of the scenarios the collection holds directly. Give at least one <code>scenario_ids</code> or <code>saved_scenario_ids</code>, and at most six in all",
        required: false,
      },
      {
        name: "saved_scenario_ids",
        type: "[]number",
        description:
          "the IDs of the saved scenarios in the collection. Give at least one <code>scenario_ids</code> or <code>saved_scenario_ids</code>, and at most six in all",
        required: false,
      },
      {
        name: "interpolation",
        type: "boolean",
        description:
          "<strong>true</strong> marks the collection as a transition path: it may hold no more than one scenario per end year, and its saved scenarios must all share one area. This endpoint does not interpolate. Defaults to <strong>false</strong>",
        required: false,
      },
      {
        name: "area_code",
        type: "string",
        description:
          "the area code for the collection (optional; auto-filled from saved scenarios for transition paths)",
        required: false,
      },
      {
        name: "end_year",
        type: "number",
        description:
          "the collection's own end year (optional; auto-filled from saved scenarios for transition paths). The <code>end_years</code> in a response come from the saved scenarios instead",
        required: false,
      },
    ],
    token: { scopes: ["scenarios:read", "scenarios:write"] },
  },
  update: {
    endpoint: "/api/v3/collections/{id}",
    method: "PUT",
    path_parameters: [idParam],
    parameters: [
      {
        name: "title",
        type: "string",
        description: "what to call the collection",
      },
      {
        name: "scenario_ids",
        type: "[]number",
        description:
          "the IDs of the scenarios the collection holds directly, replacing the current ones",
      },
      {
        name: "saved_scenario_ids",
        type: "[]number",
        description:
          "the IDs of the saved scenarios in the collection, replacing the current ones",
      },
      {
        name: "discarded",
        type: "boolean",
        description:
          "whether the collection should be in the owner's trash",
      },
      {
        name: "area_code",
        type: "string",
        description:
          "the area code for the collection",
      },
      {
        name: "end_year",
        type: "number",
        description:
          "the collection's own end year",
      },
    ],
    token: { scopes: ["scenarios:read", "scenarios:write"] },
  },
  destroy: {
    endpoint: "/api/v3/collections/{id}",
    method: "DELETE",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:read", "scenarios:write", "scenarios:delete"] },
  },
};
