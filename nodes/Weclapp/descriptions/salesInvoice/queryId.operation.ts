import {
	type INodeProperties,
	type INodePropertyOptions,
	updateDisplayOptions,
} from 'n8n-workflow';

export const queryIdOption: INodePropertyOptions = {
	name: 'Get',
	description: 'Retrieve a sales invoice by its ID',
	value: 'queryId',
	routing: {
		request: {
			method: 'GET',
			url: '=/salesInvoice/id/{{ $parameter.salesInvoiceId }}',
		},
	},
	action: 'Get sales invoice',
};

const properties: INodeProperties[] = [
	{
		displayName: 'Sales Invoice ID',
		name: 'salesInvoiceId',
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
		resource: ['salesInvoice'],
		operation: ['queryId'],
	},
};

export const queryIdDescription = updateDisplayOptions(displayOptions, properties);
