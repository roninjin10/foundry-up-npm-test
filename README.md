# Next.js with Foundry

Use pnpm from the project root to install the dependencies.

```sh
pnpm install
```

## Develop the web app

Run `pnpm dev` to start Next.js. This runs only the web server and skips
Foundry setup and contract compilation.

Open the URL printed by Next.js, typically [localhost:3000](http://localhost:3000).
Edit [src/app/page.tsx](./src/app/page.tsx) to update the page. The sample
[/api/hello](http://localhost:3000/api/hello) route returns a JSON object
with the name John Doe. Its handler lives in
[src/pages/api/hello.ts](./src/pages/api/hello.ts).

## Build the contracts and web app

Run `pnpm build` with Bash, curl and network access available.
[foundryUp.sh](./foundryUp.sh) downloads and runs `foundryup` to install
Foundry in `$HOME/.foundry`. Set `FOUNDRY_DIR` to choose another directory.
The build uses Forge directly from its `bin` directory and leaves shell
profiles unchanged.

Forge compiles [Counter.sol](./contracts/src/Counter.sol) with Solidity
0.8.17 and writes to `contracts/dist` as configured in
[foundry.toml](./foundry.toml). Next.js builds the web app after Forge
succeeds. Run `pnpm start` to serve the production build.
