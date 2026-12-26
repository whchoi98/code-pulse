import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

// The repository is public, so the owner's AWS account ID is never committed.
// It comes from DEPLOY_ACCOUNT_ID or the git-ignored .env.deploy in the project root.
const LOCAL_FILE = new URL('../.env.deploy', import.meta.url);
export const PLACEHOLDER_ACCOUNT = '123456789012';

export function deployAccount() {
  let account = process.env.DEPLOY_ACCOUNT_ID;
  if (!account) {
    try {
      account = parseEnv(readFileSync(LOCAL_FILE, 'utf8')).DEPLOY_ACCOUNT_ID;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  if (!/^\d{12}$/.test(account ?? '')) {
    throw new Error('배포 계정을 지정하세요. DEPLOY_ACCOUNT_ID 환경변수 또는 .env.deploy의 DEPLOY_ACCOUNT_ID=<12자리 계정 ID>가 필요합니다.');
  }
  return account;
}

/** Serializes a report for docs/ without the real account ID. */
export function publicReport(report) {
  return JSON.stringify(report, null, 2).replaceAll(deployAccount(), PLACEHOLDER_ACCOUNT);
}
