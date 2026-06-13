import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovEdistrictandamanApi implements ICredentialType {
        name = 'N8nDevApisetuGovEdistrictandamanApi';

        displayName = 'Apisetu Gov Edistrictandaman API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovEdistrictandaman/apisetu-gov-edistrictandaman.svg', dark: 'file:../nodes/ApisetuGovEdistrictandaman/apisetu-gov-edistrictandaman.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/edistrictandaman/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/edistrictandaman/v3',
                        description: 'The base URL of your Apisetu Gov Edistrictandaman API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
