import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const expected = {
  Frontend: '865A1683F37FD710A3D46520C0E2F244DDF7C474FBEF9704FB836AB409DF1FBC',
  Full_Stack:
    '225FD2E045F3C1EB0C2B50C5D198AE66CC6512D471034A6481BFFBF0179AEBCF',
};
for (const [role, hash] of Object.entries(expected)) {
  const data = readFileSync(
    'public/resumes/Hashan_Sooriyage_' + role + '_Engineer.pdf',
  );
  if (createHash('sha256').update(data).digest('hex').toUpperCase() !== hash)
    throw Error('Review changed public PDF for ' + role);
}
