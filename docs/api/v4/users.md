---
title: Scenario Users
sidebar_label: Scenario Users
---

import endpointData from '@site/data/api/v4/users';
import ApiEndpoint from '@site/src/components/ApiEndpoint';

Users are given access to a scenario with a role. Only the scenario's owners can see its users, with a token that may read, and manage them, with a token that may delete.

## The user object

The user object consists of the following fields:

* `email` - the user's email address.
* `role` - the role the user has within the scenario.
* `pending` - `true` while the email belongs to no ETM account yet. The user gets their role once they sign up with that email.

There are three different types of roles, a detailed description can be found [here](/main/user_manual/managing-scenarios/scenario-manage-access).

* `scenario_owner` - An owner of the scenario, can add other users and has all rights (read/write/destroy).
* `scenario_collaborator` - A collaborator to the scenario, has rights to read and update the scenario.
* `scenario_viewer` - A user that can view the contents of the scenario, even if it is marked as private.

A scenario always keeps at least one owner: changing the role of its last owner, or removing them, is refused with "Last owner cannot be altered".

## Batch requests

Adding, changing and removing users are done in batches of up to 100 users, given as `saved_scenario_users`. Each user is processed on its own, and the response is a [batch](overview.md#batches): `207 Multi-Status`, with a result for each user in the order you sent them. A user that fails does not stop the others, and the changes made for the others are kept.

## Get the users for a scenario

Lists every user of the scenario, including invitations that are still pending.

<ApiEndpoint data={endpointData.index} />

```http title="Example request"
GET /api/v4/saved_scenarios/123/users HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN
```

```json title="Example response"
{
  "data": [
    { "email": "emma@example.com", "role": "scenario_owner", "pending": false },
    { "email": "david@example.com", "role": "scenario_collaborator", "pending": false }
  ],
  "meta": {}
}
```

## Add a user to a scenario

Adds each user with the given role, and emails them an invitation to the scenario. An email that belongs to no ETM account yet is added as a pending invitation. A scenario in the trash refuses new users with `409 Conflict`.

<ApiEndpoint data={endpointData.create} />

```http title="Example request"
POST /api/v4/saved_scenarios/123/users HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN

{
  "saved_scenario_users": [
    { "email": "john@example.com", "role": "scenario_collaborator" },
    { "email": "david@example.com", "role": "scenario_viewer" }
  ]
}
```

```json title="Example response"
{
  "data": [
    {
      "status": "ok",
      "data": { "email": "john@example.com", "role": "scenario_collaborator", "pending": true }
    },
    {
      "status": "error",
      "code": "validation_failed",
      "detail": "This user already has access to this scenario",
      "source": { "pointer": "/saved_scenario_users/1" }
    }
  ],
  "meta": { "batch": { "succeeded": 1, "failed": 1, "total": 2 } }
}
```

## Update a user's role

Changes the role of each user, identified by their `email`. Owners are added before any are removed, so one request can hand a scenario to a new owner and step down the old one.

<ApiEndpoint data={endpointData.update} />

```http title="Example request"
PUT /api/v4/saved_scenarios/123/users HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN

{
  "saved_scenario_users": [
    { "email": "john@example.com", "role": "scenario_viewer" }
  ]
}
```

```json title="Example response"
{
  "data": [
    {
      "status": "ok",
      "data": { "email": "john@example.com", "role": "scenario_viewer", "pending": true }
    }
  ],
  "meta": { "batch": { "succeeded": 1, "failed": 0, "total": 1 } }
}
```

## Remove a user from a scenario

Removes each user, identified by their `email`, including pending invitations.

<ApiEndpoint data={endpointData.destroy} />

```http title="Example request"
DELETE /api/v4/saved_scenarios/123/users HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN

{
  "saved_scenario_users": [
    { "email": "john@example.com" }
  ]
}
```

```json title="Example response"
{
  "data": [
    {
      "status": "ok",
      "data": { "email": "john@example.com", "role": "scenario_viewer", "pending": true }
    }
  ],
  "meta": { "batch": { "succeeded": 1, "failed": 0, "total": 1 } }
}
```

A user the scenario does not have is reported with `not_found` and "Saved scenario user not found".
