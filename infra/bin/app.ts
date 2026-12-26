import { App, Aspects } from 'aws-cdk-lib';
import { AwsSolutionsChecks } from 'cdk-nag';
import { deployAccount } from '../../tools/deploy-account.mjs';
import { CodePulseStack } from '../lib/stack.js';

const app = new App();
new CodePulseStack(app, 'CodePulse', {
  env: { account: deployAccount(), region: 'ap-northeast-2' },
  description: 'Code Pulse official changelog briefings on the existing VPC',
});
Aspects.of(app).add(new AwsSolutionsChecks({ verbose: true }));
app.synth();
