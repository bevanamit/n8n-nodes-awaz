"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Awaz = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const GenericFunctions_1 = require("./GenericFunctions");
class Awaz {
    constructor() {
        this.description = {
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
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const resource = this.getNodeParameter('resource', 0);
        for (let i = 0; i < items.length; i++) {
            try {
                let response;
                if (resource === 'calls') {
                    const operation = this.getNodeParameter('operation', i);
                    if (operation === 'getCallDetails') {
                        const callId = this.getNodeParameter('callId', i);
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/calls/${callId}`);
                    }
                    else if (operation === 'getSubscriptions') {
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/hooks/calls`);
                    }
                }
                else if (resource === 'phones') {
                    const operation = this.getNodeParameter('operation', i);
                    if (operation === 'getAllPhones') {
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/phones`);
                    }
                    else if (operation === 'getPhoneDetails') {
                        const phoneId = this.getNodeParameter('phoneId', i);
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/phones/${phoneId}`);
                    }
                    else if (operation === 'makePhoneCall') {
                        const recipientNumber = this.getNodeParameter('recipientNumber', i);
                        const fromPhoneId = this.getNodeParameter('fromPhoneId', i);
                        const callAgentId = this.getNodeParameter('callAgentId', i);
                        const callMessage = this.getNodeParameter('callMessage', i);
                        const dynamicVariablesStr = this.getNodeParameter('dynamicVariables', i);
                        let dynamicVariables = {};
                        if (dynamicVariablesStr) {
                            try {
                                dynamicVariables = JSON.parse(dynamicVariablesStr);
                            }
                            catch (e) {
                                throw new n8n_workflow_1.NodeOperationError(this.getNode(), 'Invalid JSON in Dynamic Variables field');
                            }
                        }
                        const body = {
                            to: recipientNumber,
                            from_phone_id: fromPhoneId,
                            agent_id: callAgentId,
                            ...(callMessage && { message: callMessage }),
                            ...(Object.keys(dynamicVariables).length > 0 && { variables: dynamicVariables }),
                        };
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'POST', `/calls`, body);
                    }
                }
                else if (resource === 'agents') {
                    const operation = this.getNodeParameter('operation', i);
                    if (operation === 'getAllAgents') {
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/agents`);
                    }
                    else if (operation === 'getAgentDetails') {
                        const agentId = this.getNodeParameter('agentId', i);
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/agents/${agentId}`);
                    }
                }
                else if (resource === 'contacts') {
                    const operation = this.getNodeParameter('operation', i);
                    if (operation === 'getAllContacts') {
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/contacts`);
                    }
                    else if (operation === 'getContactDetails') {
                        const contactId = this.getNodeParameter('contactId', i);
                        response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/contacts/${contactId}`);
                    }
                }
                else if (resource === 'workspaces') {
                    response = await GenericFunctions_1.awazApiRequest.call(this, 'GET', `/workspaces`);
                }
                returnData.push({
                    json: response || {},
                    pairedItem: { item: i },
                });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: error.message,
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
exports.Awaz = Awaz;
exports.default = Awaz;
//# sourceMappingURL=Awaz.node.js.map