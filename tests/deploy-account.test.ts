import { afterEach, describe, expect, it, vi } from 'vitest';
import { deployAccount, publicReport } from '../tools/deploy-account.mjs';

afterEach(() => vi.unstubAllEnvs());

describe('deployment account', () => {
  it('uses the configured account and refuses a malformed one', () => {
    vi.stubEnv('DEPLOY_ACCOUNT_ID', '210987654321');
    expect(deployAccount()).toBe('210987654321');
    vi.stubEnv('DEPLOY_ACCOUNT_ID', 'production');
    expect(() => deployAccount()).toThrow(/DEPLOY_ACCOUNT_ID/);
  });

  it('keeps the account out of the reports committed under docs', () => {
    vi.stubEnv('DEPLOY_ACCOUNT_ID', '210987654321');
    const report = { arn: 'arn:aws:ecs:ap-northeast-2:210987654321:task/cluster/id' };
    expect(JSON.parse(publicReport(report))).toEqual({ arn: 'arn:aws:ecs:ap-northeast-2:123456789012:task/cluster/id' });
  });
});
