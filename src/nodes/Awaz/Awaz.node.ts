import {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  NodeOperationError,
} from 'n8n-workflow';

import { awazApiRequest } from './GenericFunctions';

export class Awaz implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Awaz',
    name: 'awaz',
    icon: 'file:awaz.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: 'Interact with Awaz voice call provider API',
    defaults: {
      name: 'Awaz',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'awazApi',
        required: true,
      },
    ],
    properties: [
      {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        noDataExpression: true,
        options: [
          {
            name: 'Calls',
            value: 'calls',
            description: 'Access call information and details',
          },
          {
            name: 'Phones',
            value: 'phones',
            description: 'Manage phone numbers',
          },
          {
            name: 'Agents',
            value: 'agents',
            description: 'Manage agents and AI voices',
          },
          {
            name: 'Contacts',
            value: 'contacts',
            description: 'Manage contact information',
          },
          {
            name: 'Workspaces',
            value: 'workspaces',
            description: 'Manage workspaces',
          },
        ],
        default: 'calls',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
          show: {
            resource: ['calls'],
          },
        },
        options: [
          {
            name: 'Get Call Details',
            value: 'getCallDetails',
            description: 'Get details of a specific call',
            action: 'Get call details',
          },
          {
            name: 'Get Call Subscriptions',
            value: 'getSubscriptions',
            description: 'Get subscriptions for new calls',
            action: 'Get call subscriptions',
          },
        ],
        default: 'getCallDetails',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
          show: {
            resource: ['phones'],
          },
        },
        options: [
          {
            name: 'Get All Phones',
            value: 'getAllPhones',
            description: 'Get list of all available phone numbers',
            action: 'Get all phones',
          },
          {
            name: 'Get Phone Details',
            value: 'getPhoneDetails',
            description: 'Get details of a specific phone number',
            action: 'Get phone details',
          },
          {
            name: 'Make Phone Call',
            value: 'makePhoneCall',
            description: 'Initiate a phone call to a number',
            action: 'Make a phone call',
          },
        ],
        default: 'getAllPhones',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
          show: {
            resource: ['agents'],
          },
        },
        options: [
          {
            name: 'Get All Agents',
            value: 'getAllAgents',
            description: 'Get all agents in the workspace',
            action: 'Get all agents',
          },
          {
            name: 'Get Agent Details',
            value: 'getAgentDetails',
            description: 'Get details of a specific agent',
            action: 'Get agent details',
          },
        ],
        default: 'getAllAgents',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
          show: {
            resource: ['contacts'],
          },
        },
        options: [
          {
            name: 'Get All Contacts',
            value: 'getAllContacts',
            description: 'Get all contacts',
            action: 'Get all contacts',
          },
          {
            name: 'Get Contact Details',
            value: 'getContactDetails',
            description: 'Get details of a specific contact',
            action: 'Get contact details',
          },
        ],
        default: 'getAllContacts',
      },
      // Call Details
      {
        displayName: 'Call ID',
        name: 'callId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['calls'],
            operation: ['getCallDetails'],
          },
        },
        default: '',
        description: 'The ID of the call to retrieve details for',
        placeholder: '68b4e5488300387d575eceb8',
      },
      // Agent ID
      {
        displayName: 'Agent ID',
        name: 'agentId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['agents'],
            operation: ['getAgentDetails'],
          },
        },
        default: '',
        description: 'The ID of the agent to retrieve details for',
      },
      // Contact ID
      {
        displayName: 'Contact ID',
        name: 'contactId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['contacts'],
            operation: ['getContactDetails'],
          },
        },
        default: '',
        description: 'The ID of the contact to retrieve details for',
      },
      // Phone ID
      {
        displayName: 'Phone ID',
        name: 'phoneId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['getPhoneDetails'],
          },
        },
        default: '',
        description: 'The ID of the phone to retrieve details for',
        placeholder: '661d7fb88bcadcf1d86fd8b0',
      },
      // Make Phone Call - Recipient Number
      {
        displayName: 'Recipient Phone Number',
        name: 'recipientNumber',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['makePhoneCall'],
          },
        },
        default: '',
        description: 'The phone number to call (e.g., +1234567890)',
        placeholder: '+1234567890',
      },
      // Make Phone Call - From Phone ID
      {
        displayName: 'From Phone ID',
        name: 'fromPhoneId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['makePhoneCall'],
          },
        },
        default: '',
        description: 'The phone ID to make the call from',
        placeholder: '661d7fb88bcadcf1d86fd8b0',
      },
      // Make Phone Call - Agent ID
      {
        displayName: 'Agent ID',
        name: 'callAgentId',
        type: 'string',
        required: true,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['makePhoneCall'],
          },
        },
        default: '',
        description: 'The agent ID to use for the call',
      },
      // Make Phone Call - Message/Script
      {
        displayName: 'Message / Script',
        name: 'callMessage',
        type: 'string',
        required: false,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['makePhoneCall'],
          },
        },
        default: '',
        description: 'The message or script for the AI agent to speak',
        typeOptions: {
          rows: 4,
        },
      },
      // Make Phone Call - Dynamic Variables
      {
        displayName: 'Dynamic Variables',
        name: 'dynamicVariables',
        type: 'string',
        typeOptions: {
          rows: 4,
        },
        required: false,
        displayOptions: {
          show: {
            resource: ['phones'],
            operation: ['makePhoneCall'],
          },
        },
        default: '{}',
        description: 'JSON object with dynamic variables for the call (e.g., {"name": "John", "amount": "100"})',
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];

    const resource = this.getNodeParameter('resource', 0) as string;

    for (let i = 0; i < items.length; i++) {
      try {
        let response;

        if (resource === 'calls') {
          const operation = this.getNodeParameter('operation', i) as string;

          if (operation === 'getCallDetails') {
            const callId = this.getNodeParameter('callId', i) as string;
            response = await awazApiRequest.call(this, 'GET', `/calls/${callId}`);
          } else if (operation === 'getSubscriptions') {
            response = await awazApiRequest.call(this, 'GET', `/hooks/calls`);
          }
        } else if (resource === 'phones') {
          const operation = this.getNodeParameter('operation', i) as string;

          if (operation === 'getAllPhones') {
            response = await awazApiRequest.call(this, 'GET', `/phones`);
          } else if (operation === 'getPhoneDetails') {
            const phoneId = this.getNodeParameter('phoneId', i) as string;
            response = await awazApiRequest.call(this, 'GET', `/phones/${phoneId}`);
          } else if (operation === 'makePhoneCall') {
            const recipientNumber = this.getNodeParameter('recipientNumber', i) as string;
            const fromPhoneId = this.getNodeParameter('fromPhoneId', i) as string;
            const callAgentId = this.getNodeParameter('callAgentId', i) as string;
            const callMessage = this.getNodeParameter('callMessage', i) as string;
            const dynamicVariablesStr = this.getNodeParameter('dynamicVariables', i) as string;
            
            let dynamicVariables = {};
            if (dynamicVariablesStr) {
              try {
                dynamicVariables = JSON.parse(dynamicVariablesStr);
              } catch (e) {
                throw new NodeOperationError(
                  this.getNode(),
                  'Invalid JSON in Dynamic Variables field',
                );
              }
            }

            const body = {
              to: recipientNumber,
              from_phone_id: fromPhoneId,
              agent_id: callAgentId,
              ...(callMessage && { message: callMessage }),
              ...(Object.keys(dynamicVariables).length > 0 && { variables: dynamicVariables }),
            };

            response = await awazApiRequest.call(this, 'POST', `/calls`, body);
          }
        } else if (resource === 'agents') {
          const operation = this.getNodeParameter('operation', i) as string;

          if (operation === 'getAllAgents') {
            response = await awazApiRequest.call(this, 'GET', `/agents`);
          } else if (operation === 'getAgentDetails') {
            const agentId = this.getNodeParameter('agentId', i) as string;
            response = await awazApiRequest.call(this, 'GET', `/agents/${agentId}`);
          }
        } else if (resource === 'contacts') {
          const operation = this.getNodeParameter('operation', i) as string;

          if (operation === 'getAllContacts') {
            response = await awazApiRequest.call(this, 'GET', `/contacts`);
          } else if (operation === 'getContactDetails') {
            const contactId = this.getNodeParameter('contactId', i) as string;
            response = await awazApiRequest.call(this, 'GET', `/contacts/${contactId}`);
          }
        } else if (resource === 'workspaces') {
          response = await awazApiRequest.call(this, 'GET', `/workspaces`);
        }

        returnData.push({
          json: response || {},
          pairedItem: { item: i },
        });
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: {
              error: (error as Error).message,
            },
            pairedItem: { item: i },
          });
          continue;
        }

        throw error;
      }
    }

    return [returnData];
  }
}

export default Awaz;
