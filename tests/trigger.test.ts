import { expect, test } from 'bun:test';
import type { IHookFunctions } from 'n8n-workflow';
import { getWebhookEvent } from '../nodes/WeclappTrigger/descriptions';

function configuration(parameters: Record<string, unknown>) {
	return getWebhookEvent({
		getNodeParameter: (key: string, fallback: unknown) => parameters[key] ?? fallback,
		getNode: () => ({ name: 'Weclapp Trigger' }),
	} as unknown as IHookFunctions);
}

test('existing ticket workflows retain creation only', () => {
	expect(configuration({ resource: 'ticket', event: 'ticketCreated' })).toEqual({
		requestMethod: 'POST',
		entityName: 'ticket',
		atCreate: true,
		atUpdate: false,
		atDelete: false,
	});
});

for (let mask = 1; mask < 8; mask++) {
	const events = ['created', 'changed', 'deleted'].filter((_, index) => mask & (1 << index));
	test(events.join(' + '), () => {
		expect(configuration({ entityName: 'article', events })).toEqual({
			requestMethod: 'POST',
			entityName: 'article',
			atCreate: Boolean(mask & 1),
			atUpdate: Boolean(mask & 2),
			atDelete: Boolean(mask & 4),
		});
	});
}

test('rejects empty or unsupported selections', () => {
	expect(() => configuration({ events: [] })).toThrow('Select at least one');
	expect(() => configuration({ events: ['unknown'] })).toThrow('Select at least one');
	expect(() => configuration({ entityName: 'unknown' })).toThrow('Unsupported weclapp entity');
});

test('accepts GET and rejects unsupported methods', () => {
	expect(configuration({ requestMethod: 'GET' }).requestMethod).toBe('GET');
	expect(() => configuration({ requestMethod: 'PUT' })).toThrow('POST or GET');
});

test('optional request method overrides the legacy setting', () => {
	expect(configuration({ options: { requestMethod: 'GET' } }).requestMethod).toBe('GET');
	expect(
		configuration({ requestMethod: 'GET', options: { requestMethod: 'POST' } }).requestMethod,
	).toBe('POST');
	expect(() => configuration({ options: { requestMethod: 'PUT' } })).toThrow('POST or GET');
});
