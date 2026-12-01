---
title: Collections
---

import endpointData from '@site/data/api/v4/collections';
import ApiEndpoint from '@site/src/components/ApiEndpoint';

A collection compares up to six of your [scenarios](scenarios.md) side by side in the Collections app. You address a collection by its ID, and it lists its scenarios by theirs.

## The Collection object

All collections contain the following attributes, which will be part of any response about a collection:

* `id` - the numeric ID of the collection.
* `title` - the title of the collection, shown in the list.
* `version` - the tag of the [model version](../../main/user_manual/model-versions.md) its scenarios are calculated with.
* `saved_scenario_ids` - the IDs of the [scenarios](scenarios.md) in the collection, in the order they are shown.
* `collections_app_url` - the address that opens the collection in the Collections app. It carries only the collection's ID, except on stable version 2025.01, which still uses that version's older address.
* `owner` - information about the owner of the collection:
  * `id` - the owner's unique ID number.
  * `name` - the owner's name.
* `discarded_at` - when the collection was [moved to the trash](#discard-and-restore-a-collection), or null.
* `created_at` - date of creation.
* `updated_at` - date of last update.

### Authentication

Anyone can read a collection whose scenarios are all public, without a token. Otherwise, a collection can be read by its owner, and by anyone who can read every scenario in it. Only its owner can change it, move it to the trash and back, or delete it.

## Getting information about a collection

<ApiEndpoint data={endpointData.show} />

```http title="Example request"
GET /api/v4/collections/7 HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN
```

```json title="Example response"
{
  "data": {
    "id": 7,
    "title": "My collection",
    "version": "latest",
    "discarded_at": null,
    "created_at": "2026-12-01T10:00:00.000Z",
    "updated_at": "2026-12-01T10:00:00.000Z",
    "owner": { "id": 42, "name": "Emma" },
    "saved_scenario_ids": [123, 124],
    "collections_app_url": "https://collections.energytransitionmodel.com/collections/7?locale=en"
  },
  "meta": {}
}
```

## Listing your collections

Lists the collections you own, newest first. Collections in the trash are left out. [The list is paginated](overview.md#pagination).

<ApiEndpoint data={endpointData.index} />

```http title="Example request"
GET /api/v4/collections?page=1 HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN
```

```json title="Example response"
{
  "data": [
    {
      "id": 7,
      "title": "My collection",
      ...
    },
    ...
  ],
  "meta": {
    "pagination": { "page": 1, "limit": 25, "pages": 1, "count": 3 }
  }
}
```

## Create a collection

Creates a collection of one to six scenarios, in the order given by `saved_scenario_ids`. Every scenario must be calculated with the collection's `version`, and you must have a role on it. A scenario you have no role on, one in the trash, and one that does not exist are refused alike, with "Saved scenario … not found".

<ApiEndpoint data={endpointData.create} />

```http title="Example request"
POST /api/v4/collections HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN

{
  "collection": {
    "title": "My collection",
    "version": "latest",
    "saved_scenario_ids": [123, 124]
  }
}
```

```json title="Example response"
{
  "data": {
    "id": 7,
    "title": "My collection",
    "version": "latest",
    ...
    "saved_scenario_ids": [123, 124],
    "collections_app_url": "https://collections.energytransitionmodel.com/collections/7?locale=en"
  },
  "meta": {}
}
```

## Update a collection

Updates a collection's `title`, or replaces its scenarios with a new `saved_scenario_ids`. The same rules as on create apply to the scenarios. A collection's `version` cannot be changed.

<ApiEndpoint data={endpointData.update} />

```http title="Example request"
PUT /api/v4/collections/7 HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN

{
  "collection": {
    "title": "My renamed collection",
    "saved_scenario_ids": [124, 123, 125]
  }
}
```

```json title="Example response"
{
  "data": {
    "id": 7,
    "title": "My renamed collection",
    ...
    "saved_scenario_ids": [124, 123, 125],
    ...
  },
  "meta": {}
}
```

## Discard and restore a collection

Discarding moves a collection to the trash, which leaves it out of your list. Restoring brings it back.

<ApiEndpoint data={endpointData.discard} />

```http title="Example request"
PUT /api/v4/collections/7/discard HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN
```

<ApiEndpoint data={endpointData.restore} />

```http title="Example request"
PUT /api/v4/collections/7/restore HTTP/2
Host: my.energytransitionmodel.com
Accept: application/json
Authorization: Bearer YOUR_TOKEN
```

## Delete a collection

Deletes a collection for good. The scenarios in it are not affected.

<ApiEndpoint data={endpointData.destroy} />

```http title="Example request"
DELETE /api/v4/collections/7 HTTP/2
Host: my.energytransitionmodel.com
Authorization: Bearer YOUR_TOKEN
```

```http title="Example response"
HTTP/2 204 No Content
```
