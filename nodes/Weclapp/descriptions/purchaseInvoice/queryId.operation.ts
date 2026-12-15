import {
	type INodeProperties,
	type INodePropertyOptions,
	updateDisplayOptions,
} from 'n8n-workflow';

export const queryIdOption: INodePropertyOptions = {
	name: 'Get',
	description: 'Retrieve a purchase invoice by its ID',
	value: 'queryId',
	routing: {
		request: {
			method: 'GET',
			url: '=/purchaseInvoice/id/{{ $parameter.purchaseInvoiceId }}',
		},
	},
	action: 'Get purchase invoice',
};

const properties: INodeProperties[] = [
	{
		displayName: 'Purchase Invoice ID',
		name: 'purchaseInvoiceId',
		type: 'resourceLocator',
		default: {
			mode: 'id',
			value: '',
		},
		modes: [
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				placeholder: 'e.g. 12345',
			},
		],
		required: true,
	},
];

const displayOptions = {
	show: {
		resource: ['purchaseInvoice'],
		operation: ['queryId'],
	},
};

export const queryIdDescription = updateDisplayOptions(displayOptions, properties);
