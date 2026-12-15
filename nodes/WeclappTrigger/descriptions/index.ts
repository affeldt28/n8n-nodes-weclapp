import {
	type IHookFunctions,
	type INodeProperties,
	type IWebhookFunctions,
	NodeOperationError,
} from 'n8n-workflow';
import { entities } from './entities';

export interface WebhookEvent {
	requestMethod: 'GET' | 'POST';
	entityName: string;
	atCreate: boolean;
	atUpdate: boolean;
	atDelete: boolean;
}

const events = [
	{ name: 'Created', value: 'created' },
	{ name: 'Changed', value: 'changed' },
	{ name: 'Deleted', value: 'deleted' },
];

export const triggerProperties: INodeProperties[] = [
	{
		// Keep the original hidden parameter for saved workflows.
		displayName: 'Request Method',
		name: 'requestMethod',
		type: 'hidden',
		noDataExpression: true,
		default: 'POST',
	},
	{
		displayName: 'Entity',
		name: 'entityName',
		type: 'options',
		noDataExpression: true,
		options: entities,
		default: 'ticket',
	},
	{
		displayName: 'Trigger On',
		name: 'events',
		type: 'multiOptions',
		noDataExpression: true,
		required: true,
		options: events,
		default: ['created'],
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		options: [
			{
				displayName: 'Request Method',
				name: 'requestMethod',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'GET', value: 'GET' },
					{ name: 'POST', value: 'POST' },
				],
				default: 'POST',
				description: 'HTTP method weclapp uses to deliver events to n8n',
			},
		],
	},
];

export function getRequestMethod(
	context: IHookFunctions | IWebhookFunctions,
): WebhookEvent['requestMethod'] {
	const options = context.getNodeParameter('options', {}) as { requestMethod?: string };
	const method = options.requestMethod ?? context.getNodeParameter('requestMethod', 'POST');
	if (method !== 'POST' && method !== 'GET') {
		throw new NodeOperationError(context.getNode(), 'Request method must be POST or GET');
	}
	return method;
}

export function getWebhookEvent(context: IHookFunctions): WebhookEvent {
	const requestMethod = getRequestMethod(context);
	const entityName = context.getNodeParameter('entityName', 'ticket') as string;
	const selected = context.getNodeParameter('events', ['created']);
	if (!entities.some(({ value }) => value === entityName)) {
		throw new NodeOperationError(
			context.getNode(),
			`Unsupported weclapp entity: ${entityName}`,
		);
	}
	if (
		!Array.isArray(selected) ||
		!selected.length ||
		selected.some((event) => !events.some(({ value }) => value === event))
	) {
		throw new NodeOperationError(context.getNode(), 'Select at least one valid event');
	}
	return {
		requestMethod,
		entityName,
		atCreate: selected.includes('created'),
		atUpdate: selected.includes('changed'),
		atDelete: selected.includes('deleted'),
	};
}
