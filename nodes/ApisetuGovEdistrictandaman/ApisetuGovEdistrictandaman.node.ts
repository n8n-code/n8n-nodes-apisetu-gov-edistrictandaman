import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovEdistrictandaman implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Edistrictandaman',
                name: 'N8nDevApisetuGovEdistrictandaman',
                icon: { light: 'file:./apisetu-gov-edistrictandaman.svg', dark: 'file:./apisetu-gov-edistrictandaman.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'EDistrict Andaman portal issues certificates like Local and Income Certificates.',
                defaults: { name: 'Apisetu Gov Edistrictandaman' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovEdistrictandamanApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
