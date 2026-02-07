"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.awazApiRequest = awazApiRequest;
exports.awazApiRequestAllItems = awazApiRequestAllItems;
const n8n_workflow_1 = require("n8n-workflow");
async function awazApiRequest(method, resource, body = {}, qs = {}) {
    try {
        const credentials = await this.getCredentials('awazApi');
        const options = {
            method: method,
            url: `https://api.awaz.ai/v1${resource}`,
            headers: {
                'Authorization': `Bearer ${credentials.apiKey}`,
                'Content-Type': 'application/json',
            },
            qs,
            body,
            json: true,
        };
        const response = await this.helpers.request(options);
        return response;
    }
    catch (error) {
        throw new n8n_workflow_1.NodeApiError(this.getNode(), error);
    }
}
async function awazApiRequestAllItems(propertyName, method, resource, body = {}, qs = {}) {
    const returnData = [];
    let responseData;
    qs.limit = 100;
    qs.offset = 0;
    do {
        responseData = await awazApiRequest.call(this, method, resource, body, qs);
        if (responseData && responseData[propertyName]) {
            returnData.push(...responseData[propertyName]);
        }
        qs.offset = qs.offset + qs.limit;
    } while (responseData && responseData[propertyName] && responseData[propertyName].length !== 0);
    return returnData;
}
//# sourceMappingURL=GenericFunctions.js.map