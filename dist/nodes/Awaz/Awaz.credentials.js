"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Awaz = void 0;
class Awaz {
    constructor() {
        this.name = 'awazApi';
        this.displayName = 'Awaz API';
        this.icon = 'file:awaz-credential.svg';
        this.properties = [
            {
                displayName: 'API Key',
                name: 'apiKey',
                type: 'string',
                required: true,
                default: '',
                typeOptions: {
                    password: true,
                },
                description: 'Your Awaz API Key from https://app.awaz.ai/settings#integrations',
            },
        ];
    }
}
exports.Awaz = Awaz;
exports.default = Awaz;
//# sourceMappingURL=Awaz.credentials.js.map