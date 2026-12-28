const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { mkdtempSync, rmSync, symlinkSync, writeFileSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const test = require('node:test')
const { scripts } = require('../package.json')

for (const custom of [false, true]) {
  test(`build runs Forge before Next with ${custom ? 'FOUNDRY_DIR' : 'only HOME'}`, (t) => {
    const home = mkdtempSync(join(tmpdir(), 'foundry build-'))
    t.after(() => rmSync(home, { recursive: true, force: true }))
    // Limit PATH to the tools needed by the script and an offline installer.
    for (const tool of ['bash', 'mkdir', 'chmod', 'cat']) {
      symlinkSync(`/bin/${tool}`, join(home, tool))
    }
    writeFileSync(join(home, 'curl'), `#!/bin/sh
while [ "$1" != "-o" ]; do shift || exit 1; done
cat > "$2" <<'INSTALLER'
#!/bin/sh
cat > "$FOUNDRY_DIR/bin/forge" <<'FORGE'
#!/bin/sh
echo forge "$1"
FORGE
chmod +x "$FOUNDRY_DIR/bin/forge"
INSTALLER
`, { mode: 0o755 })
    writeFileSync(join(home, 'next'), '#!/bin/sh\necho next "$1"\n', { mode: 0o755 })
    const env = { HOME: home, PATH: home }
    if (custom) env.FOUNDRY_DIR = join(home, 'custom tools')
    const result = spawnSync('/bin/sh', ['-c', scripts.build], {
      cwd: join(__dirname, '..'),
      env,
      encoding: 'utf8',
    })
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /forge build\nnext build\n$/)
  })
}
