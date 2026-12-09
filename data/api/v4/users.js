const idParam = {
  name: "id",
  type: "number",
  description: "the scenario ID",
};

const usersParam = (description) => ({
  name: "saved_scenario_users",
  type: "array",
  required: true,
  description,
});

export default {
  index: {
    endpoint: "/api/v4/saved_scenarios/{id}/users",
    method: "GET",
    path_parameters: [idParam],
    token: { scopes: ["scenarios:read"] },
  },
  create: {
    endpoint: "/api/v4/saved_scenarios/{id}/users",
    method: "POST",
    path_parameters: [idParam],
    parameters: [
      usersParam("the users to add, each with an <code>email</code> and a <code>role</code>"),
    ],
    token: { scopes: ["scenarios:delete"] },
  },
  update: {
    endpoint: "/api/v4/saved_scenarios/{id}/users",
    method: "PUT",
    path_parameters: [idParam],
    parameters: [
      usersParam("the users whose role to change, each with an <code>email</code> and the new <code>role</code>"),
    ],
    token: { scopes: ["scenarios:delete"] },
  },
  destroy: {
    endpoint: "/api/v4/saved_scenarios/{id}/users",
    method: "DELETE",
    path_parameters: [idParam],
    parameters: [usersParam("the users to remove, each with an <code>email</code>")],
    token: { scopes: ["scenarios:delete"] },
  },
};
