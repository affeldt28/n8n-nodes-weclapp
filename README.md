# n8n-nodes-weclapp

This is an n8n community node. It lets you use weclapp in your n8n workflows.

weclapp is a cloud-based ERP software that helps businesses manage their operations, including sales, inventory, and customer relationships. With this n8n node, you can integrate weclapp into your automated workflows to streamline your business processes.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

This node currently supports the following weclapp resources and operations:

> [!TIP]
> This only lists the operations that are implemented in this node. For a complete list of available operations, refer to the [weclapp API documentation](https://www.weclapp.com/api/).

### Article

| Operation                   | API                                                                                                                         | Implemented |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query articles              | [GET /article](https://www.weclapp.com/api/#get-/article)                                                                   | ✅           |
| Count articles              | [GET /article/count](https://www.weclapp.com/api/#get-/article/count)                                                       | ✅           |
| Query article by ID         | [GET /article/id/{id}](https://www.weclapp.com/api/#get-/article/id/-id-)                                                   | ✅           |

### Party

| Operation                        | API                                                                                                                                                       | Implemented |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query party                      | [GET /party](https://www.weclapp.com/api/#get-/party)                                                                                                     | ✅           |
| Create party                     | [POST /party](https://www.weclapp.com/api/#post-/party)                                                                                                   | ✅           |
| Count parties                    | [GET /party/count](https://www.weclapp.com/api/#get-/party/count)                                                                                         | ✅           |
| Query party by id                | [GET /party/id/{id}](https://www.weclapp.com/api/#get-/party/id/-id-)                                                                                     | ✅           |

### Purchase Invoice

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query purchase invoices  | [GET /purchaseInvoice](https://www.weclapp.com/api/#get-/purchaseInvoice)                                       | ✅           |
| Create purchase invoice  | [POST /purchaseInvoice](https://www.weclapp.com/api/#post-/purchaseInvoice)                                     | ✅           |
| Count purchase invoices  | [GET /purchaseInvoice/count](https://www.weclapp.com/api/#get-/purchaseInvoice/count)                           | ✅           |

### Purchase Order

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query purchase orders  | [GET /purchaseOrder](https://www.weclapp.com/api/#get-/purchaseOrder)                                       | ✅           |
| Create purchase order  | [POST /purchaseOrder](https://www.weclapp.com/api/#post-/purchaseOrder)                                     | ✅           |
| Count purchase orders  | [GET /purchaseOrder/count](https://www.weclapp.com/api/#get-/purchaseOrder/count)                           | ✅           |

### Recurring Invoice

> [!CAUTION]
> This is an unofficial implementation of the weclapp API. The following operations are implemented. But it's not officially documented in the weclapp API documentation. Use at your own risk.

| Operation                | API                                                                                     | Implemented |
| ------------------------ | --------------------------------------------------------------------------------------- | ----------- |
| Query recurring invoices | [GET /recurringInvoice](https://www.weclapp.com/api/#get-/recurringInvoice)             | ✅           |
| Count recurring invoices | [GET /recurringInvoice/count](https://www.weclapp.com/api/#get-/recurringInvoice/count) | ✅           |

### Sales Invoice

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query sales invoices  | [GET /salesInvoice](https://www.weclapp.com/api/#get-/salesInvoice)                                       | ✅           |
| Create sales invoice  | [POST /salesInvoice](https://www.weclapp.com/api/#post-/salesInvoice)                                     | ✅           |
| Count sales invoices  | [GET /salesInvoice/count](https://www.weclapp.com/api/#get-/salesInvoice/count)                           | ✅           |

### Sales Order

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query sales orders    | [GET /salesOrder](https://www.weclapp.com/api/#get-/salesOrder)                                           | ✅           |
| Create sales order    | [POST /salesOrder](https://www.weclapp.com/api/#post-/salesOrder)                                         | ✅           |
| Count sales orders    | [GET /salesOrder/count](https://www.weclapp.com/api/#get-/salesOrder/count)                               | ✅           |

### User

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query users           | [GET /user](https://www.weclapp.com/api/#get-/user)                                                       | ✅           |
| Create user           | [POST /user](https://www.weclapp.com/api/#post-/user)                                                     | ✅           |
| Count users           | [GET /user/count](https://www.weclapp.com/api/#get-/user/count)                                           | ✅           |

### Ticket

| Operation                 | API                                                                                                                       | Implemented |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query tickets             | [GET /ticket](https://www.weclapp.com/api/#get-/ticket)                                                                   | ✅           |
| Create ticket             | [POST /ticket](https://www.weclapp.com/api/#post-/ticket)                                                                 | ✅           |
| Count tickets             | [GET /ticket/count](https://www.weclapp.com/api/#get-/ticket/count)                                                       | ✅           |
| Get ticket                | [GET /ticket/id/{id}](https://www.weclapp.com/api/#get-/ticket/id/-id-)                                                   | ✅           |
| Update ticket             | [PUT /ticket/id/{id}](https://www.weclapp.com/api/#put-/ticket/id/-id-)                                                   | ✅           |
| Delete ticket             | [DELETE /ticket/id/{id}](https://www.weclapp.com/api/#delete-/ticket/id/-id-)                                             | ✅           |

### Webhook

| Operation      | API                                                                             | Implemented |
| -------------- | ------------------------------------------------------------------------------- | ----------- |
| Query webhooks | [GET /webhook](https://www.weclapp.com/api/#get-/webhook)                       | ✅           |
| Create webhook | [POST /webhook](https://www.weclapp.com/api/#post-/webhook)                     | ✅           |
| Count webhooks | [GET /webhook/count](https://www.weclapp.com/api/#get-/webhook/count)           | ✅           |
| Get webhook    | [GET /webhook/id/{id}](https://www.weclapp.com/api/#get-/webhook/id/-id-)       | ✅           |
| Update webhook | [PUT /webhook/id/{id}](https://www.weclapp.com/api/#put-/webhook/id/-id-)       | ✅           |
| Delete webhook | [DELETE /webhook/id/{id}](https://www.weclapp.com/api/#delete-/webhook/id/-id-) | ✅           |

## Credentials

This node uses the **Weclapp API** credential.

You need:

* A weclapp tenant, available at `https://<TENANT>.weclapp.com`
* An API token from your weclapp account

To configure the credential in n8n:

1. Create a new **Weclapp API** credential.
2. Enter your **Tenant**. For `https://example.weclapp.com`, enter `example`.
3. Enter your **API Token**. You can configure it in weclapp under **My settings > API**.
4. Save the credential.

The node sends the token as the `AuthenticationToken` header and calls the weclapp API at `https://<TENANT>.weclapp.com/webapp/api/v2`.

## Compatibility

This package uses the n8n community node API version 1 and depends on `n8n-workflow`.

No specific minimum n8n version is pinned in this package yet.

## Usage

### Weclapp Trigger

Select your **Weclapp API** credential and an **Entity**. Under **Trigger On**,
choose one or more events from **Created**, **Changed**, and **Deleted**.
The default is **Ticket** with **Created** selected. Activating the workflow
registers one webhook for all selected events. Deactivating it removes that
webhook. Existing records are not imported.

Your n8n webhook URL must be reachable from weclapp. The API token needs permission
to create, read, and delete webhooks. To test the default settings, listen for a test event
and then create a ticket in weclapp.

The trigger uses POST by default and outputs the webhook request body.
To receive query parameters instead, select **Options → Add Option → Request Method**
and choose **GET**. For new tickets, use **Weclapp > Ticket > Get** with
the ticket ID from the event if you need the full ticket details.

For query operations, use the available query parameters to shape the weclapp request:

* **Return All** automatically fetches every page and returns one response with all matching records nested in `result`. Other top-level arrays and arrays inside `additionalProperties` are also combined across pages; other fields retain their first returned value. Filters, sorting, and selected properties still apply.
* With **Return All** off (the default), enable **Use Pagination** to control **Page**, **Page Size**, and **Offset** manually.
* **Sort** adds one or more sort criteria.
* **Filter Mode** supports basic n8n filters or advanced weclapp filter operators.
* **Properties** limits the returned fields.
* **Include Referenced Entities** includes referenced entities in the response.
* **Serialize Nulls** controls whether null values are included.
* **Additional Properties** is available for article queries.

For the **User > Create** operation, enable **Dry Run** to validate the request without creating the user in weclapp.

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
* [weclapp api documentation](https://www.weclapp.com/api/)
