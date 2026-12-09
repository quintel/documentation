const idParam = {
  name: "id",
  type: "number",
  description: "the collection ID",
};

const savedScenarioIds = (description) => ({
  name: "saved_scenario_ids",
  type: "array",
  description,
});

export default {
  index: {
    endpoint: "/api/v4/collections",
    method: "GET",
    parameters: [
      { name: "page", type: "number", description: "the page to show, from 1" },
      {
        name: "limit",
        type: "number",
        description: "how many collections to show per page: 25 when not given, at most 100",
      },
    ],
    token: { scopes: ["scenarios:read"] },
  },
  show: {
    endpoint: "/api/v4/collections/{id}",
    method: "GET",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:read"], type: "optional" },
  },
  create: {
    endpoint: "/api/v4/collections",
    method: "POST",
    parameters: [
      { name: "title", type: "string", required: true, description: "the collection's title" },
      {
        name: "version",
        type: "string",
        required: true,
        description: "the tag of the model version its scenarios are calculated with",
      },
      {
        ...savedScenarioIds("the IDs of one to six scenarios to compare, in the order to show them"),
        required: true,
      },
    ],
    token: { scopes: ["scenarios:write"] },
  },
  update: {
    endpoint: "/api/v4/collections/{id}",
    method: "PUT",
    path_parameters: [idParam],
    parameters: [
      { name: "title", type: "string", description: "the collection's title" },
      savedScenarioIds("the IDs of one to six scenarios, replacing the collection's list"),
    ],
    token: { scopes: ["scenarios:write"] },
  },
  discard: {
    endpoint: "/api/v4/collections/{id}/discard",
    method: "PUT",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:delete"] },
  },
  restore: {
    endpoint: "/api/v4/collections/{id}/restore",
    method: "PUT",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:delete"] },
  },
  destroy: {
    endpoint: "/api/v4/collections/{id}",
    method: "DELETE",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:delete"] },
  },
};
