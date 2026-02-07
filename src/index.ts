// This file exports all nodes which will be included in the package
import { INodeType } from 'n8n-workflow';
import { ICredentialType } from 'n8n-workflow';

import AwazNode from './nodes/Awaz/Awaz.node';
import AwazCredentials from './nodes/Awaz/Awaz.credentials';

export {
  AwazNode as Awaz,
  AwazCredentials,
};
