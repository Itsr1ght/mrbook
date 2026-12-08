# Build the Preact client bundle with Bun.
FROM oven/bun:1.4.2 AS frontend-build

WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY vite.config.js ./
COPY static/js ./static/js
RUN bun run build

# Install and serve the Django application.
FROM ghcr.io/astral-sh/uv:python3.12-trixie-slim AS app

WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PYTHONUNBUFFERED=1 \
    PATH="/app/.venv/bin:$PATH"

COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

COPY . .
COPY --from=frontend-build /app/static/build ./static/build

# Django settings require a key during asset collection; this build-only value
# is not persisted in the image environment.
RUN SECRET_KEY=build-only-not-a-runtime-secret uv run python manage.py tailwind build \
    && SECRET_KEY=build-only-not-a-runtime-secret uv run python manage.py collectstatic --noinput

EXPOSE 8000

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "1", "--threads", "2"]
