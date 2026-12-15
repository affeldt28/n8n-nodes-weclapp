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

### Article

| Operation                   | API                                                                                                                         | Implemented |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query articles              | [GET /article](https://www.weclapp.com/api/#get-/article)                                                                   | ✅           |
| Create articles             | [POST /article](https://www.weclapp.com/api/#post-/article)                                                                 | 🚫           |
| Count articles              | [GET /article/count](https://www.weclapp.com/api/#get-/article/count)                                                       | ✅           |
| Query article by ID         | [GET /article/id/{id}](https://www.weclapp.com/api/#get-/article/id/-id-)                                                   | ✅           |
| Update article              | [PUT /article/id/{id}](https://www.weclapp.com/api/#put-/article/id/-id-)                                                   | 🚫           |
| Delete article              | [DELETE /article/id/{id}](https://www.weclapp.com/api/#delete-/article/id/-id-)                                             | 🚫           |
| Change unit                 | [POST /article/id/{id}/changeUnit](https://www.weclapp.com/api/#post-/article/id/-id-/changeUnit)                           | 🚫           |
| Create datasheet PDF        | [POST /article/id/{id}/createDatasheetPdf](https://www.weclapp.com/api/#post-/article/id/-id-/createDatasheetPdf)           | 🚫           |
| Create label PDF            | [POST /article/id/{id}/createLabelPdf](https://www.weclapp.com/api/#post-/article/id/-id-/createLabelPdf)                   | 🚫           |
| Download article image      | [GET /article/id/{id}/downloadArticleImage](https://www.weclapp.com/api/#get-/article/id/-id-/downloadArticleImage)         | 🚫           |
| Download main article image | [GET /article/id/{id}/downloadMainArticleImage](https://www.weclapp.com/api/#get-/article/id/-id-/downloadMainArticleImage) | 🚫           |
| Packaging unit structure    | [GET /article/id/{id}/packagingUnitStructure](https://www.weclapp.com/api/#get-/article/id/-id-/packagingUnitStructure)     | 🚫           |
| Upload article image        | [POST /article/id/{id}/uploadArticleImage](https://www.weclapp.com/api/#post-/article/id/-id-/uploadArticleImage)           | 🚫           |

### Party

| Operation                        | API                                                                                                                                                       | Implemented |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query party                      | [GET /party](https://www.weclapp.com/api/#get-/party)                                                                                                     | ✅           |
| Create party                     | [POST /party](https://www.weclapp.com/api/#post-/party)                                                                                                   | ✅           |
| Count parties                    | [GET /party/count](https://www.weclapp.com/api/#get-/party/count)                                                                                         | ✅           |
| Query party by id                | [GET /party/id/{id}](https://www.weclapp.com/api/#get-/party/id/-id-)                                                                                     | ✅           |
| Update party                     | [PUT /party/id/{id}](https://www.weclapp.com/api/#put-/party/id/-id-)                                                                                     | 🚫           |
| Delete party                     | [DELETE /party/id/{id}](https://www.weclapp.com/api/#delete-/party/id/-id-)                                                                               | 🚫           |
| Create public page               | [POST /party/id/{id}/createPublicPage](https://www.weclapp.com/api/#post-/party/id/-id-/createPublicPage)                                                 | 🚫           |
| Download image                   | [GET /party/id/{id}/downloadImage](https://www.weclapp.com/api/#get-/party/id/-id-/downloadImage)                                                         | 🚫           |
| Transfer address to open records | [POST /party/id/{id}/startTransferAddressesToOpenRecords](https://www.weclapp.com/api/#post-/party/id/-id-/startTransferAddressesToOpenRecords)           | 🚫           |
| Transfer email to open records   | [POST /party/id/{id}/startTransferEmailAddressesToOpenRecords](https://www.weclapp.com/api/#post-/party/id/-id-/startTransferEmailAddressesToOpenRecords) | 🚫           |
| Upload image                     | [POST /party/id/{id}/uploadImage](https://www.weclapp.com/api/#post-/party/id/-id-/uploadImage)                                                           | 🚫           |

### Recurring Invoice

> [!CAUTION]
> This is an unofficial implementation of the weclapp API. The following operations are implemented. But it's not officially documented in the weclapp API documentation. Use at your own risk.

| Operation                | API                                                                                     | Implemented |
| ------------------------ | --------------------------------------------------------------------------------------- | ----------- |
| Query recurring invoices | [GET /recurringInvoice](https://www.weclapp.com/api/#get-/recurringInvoice)             | ✅           |
| Count recurring invoices | [GET /recurringInvoice/count](https://www.weclapp.com/api/#get-/recurringInvoice/count) | ✅           |

### User

| Operation             | API                                                                                                       | Implemented |
| --------------------- | --------------------------------------------------------------------------------------------------------- | ----------- |
| Query users           | [GET /user](https://www.weclapp.com/api/#get-/user)                                                       | ✅           |
| Create user           | [POST /user](https://www.weclapp.com/api/#post-/user)                                                     | ✅           |
| Count users           | [GET /user/count](https://www.weclapp.com/api/#get-/user/count)                                           | ✅           |
| Current user          | [GET /user/currentUser](https://www.weclapp.com/api/#get-/user/currentUser)                               | 🚫           |
| Query user by ID      | [GET /user/id/{id}](https://www.weclapp.com/api/#get-/user/id/-id-)                                       | 🚫           |
| Update user           | [PUT /user/id/{id}](https://www.weclapp.com/api/#put-/user/id/-id-)                                       | 🚫           |
| Delete mfa device     | [POST /user/id/{id}/deleteMfaDevice](https://www.weclapp.com/api/#post-/user/id/-id-/deleteMfaDevice)     | 🚫           |
| Invite user           | [POST /user/id/{id}/invite](https://www.weclapp.com/api/#post-/user/id/-id-/invite)                       | 🚫           |
| Read user mfa devices | [GET /user/id/{id}/readMfaDevices](https://www.weclapp.com/api/#get-/user/id/-id-/readMfaDevices)         | 🚫           |
| Soft delete user      | [POST /user/id/{id}/softDelete](https://www.weclapp.com/api/#post-/user/id/-id-/softDelete)               | 🚫           |
| User image            | [GET /user/id/{id}/userImage](https://www.weclapp.com/api/#get-/user/id/-id-/userImage)                   | 🚫           |
| User image thumbnail  | [GET /user/id/{id}/userImageThumbnail](https://www.weclapp.com/api/#get-/user/id/-id-/userImageThumbnail) | 🚫           |

### Ticket

| Operation                 | API                                                                                                                       | Implemented |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Query tickets             | [GET /ticket](https://www.weclapp.com/api/#get-/ticket)                                                                   | ✅           |
| Create ticket             | [POST /ticket](https://www.weclapp.com/api/#post-/ticket)                                                                 | ✅           |
| Count tickets             | [GET /ticket/count](https://www.weclapp.com/api/#get-/ticket/count)                                                       | ✅           |
| Get ticket                | [GET /ticket/id/{id}](https://www.weclapp.com/api/#get-/ticket/id/-id-)                                                   | ✅           |
| Update ticket             | [PUT /ticket/id/{id}](https://www.weclapp.com/api/#put-/ticket/id/-id-)                                                   | ✅           |
| Delete ticket             | [DELETE /ticket/id/{id}](https://www.weclapp.com/api/#delete-/ticket/id/-id-)                                             | ✅           |
| Create performance record | [POST /ticket/id/{id}/createPerformanceRecord](https://www.weclapp.com/api/#post-/ticket/id/-id-/createPerformanceRecord) | 🚫           |
| Create public page        | [POST /ticket/id/{id}/createPublicPage](https://www.weclapp.com/api/#post-/ticket/id/-id-/createPublicPage)               | 🚫           |
| Disable public page       | [POST /ticket/id/{id}/disablePublicPage](https://www.weclapp.com/api/#post-/ticket/id/-id-/disablePublicPage)             | 🚫           |
| Link sales order          | [POST /ticket/id/{id}/linkSalesOrder](https://www.weclapp.com/api/#post-/ticket/id/-id-/linkSalesOrder)                   | 🚫           |
| Unlink sales order        | [POST /ticket/id/{id}/unlinkSalesOrder](https://www.weclapp.com/api/#post-/ticket/id/-id-/unlinkSalesOrder)               | 🚫           |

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
