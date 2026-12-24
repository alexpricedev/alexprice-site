# .bun-version is the only place the version is written: config/deploy.yml passes
# it in, and the check below stops a build that was given a different one.
#   docker build --build-arg BUN_VERSION="$(cat .bun-version)" .
ARG BUN_VERSION

FROM oven/bun:${BUN_VERSION} AS build
WORKDIR /app
COPY package.json bun.lock .bun-version ./
RUN [ "$(bun --version)" = "$(cat .bun-version)" ] || { echo "Image has Bun $(bun --version), .bun-version says $(cat .bun-version)" >&2; exit 1; }
RUN bun install --frozen-lockfile --ignore-scripts
COPY . .
RUN bun run build

FROM oven/bun:${BUN_VERSION}
WORKDIR /app
ENV NODE_ENV=production
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production --ignore-scripts
COPY tsconfig.json ./
COPY public ./public
COPY src ./src
COPY --from=build /app/dist ./dist
USER bun
EXPOSE 3000
CMD ["bun", "run", "start"]
