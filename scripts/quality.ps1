$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
  pnpm exec next typegen
  if ($LASTEXITCODE -ne 0) { throw 'Failed route type generation' }
  node --test deployment/cloudflare/gate.test.mjs
  if ($LASTEXITCODE -ne 0) { throw "Failed edge controls" }
  foreach ($task in 'lint','typecheck','typecheck:test','format:check','test:coverage','build','test:browser') {
    pnpm run $task
    if ($LASTEXITCODE -ne 0) { throw "Failed quality gate $task" }
  }
  git diff --check
  if ($LASTEXITCODE -ne 0) { throw 'Whitespace errors' }
} finally {
  Pop-Location
}
