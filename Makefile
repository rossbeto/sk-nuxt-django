# sk-nuxt-django: web/ (Nuxt) + api/ (py-django). `make help` lists the targets.
.DEFAULT_GOAL := help
.PHONY: help setup lint typecheck test api-ci web-build up down smoke ci

PNPM := corepack pnpm --dir web

help: ## List targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-12s %s\n", $$1, $$2}'

setup: ## Install the web dependencies (creates web/pnpm-lock.yaml: commit it) and the API's
	$(PNPM) install
	$(MAKE) -C api setup

lint: ## ESLint (web)
	$(PNPM) run lint

typecheck: ## nuxt typecheck (web)
	$(PNPM) run typecheck

test: ## Vitest (web)
	$(PNPM) run test

api-ci: ## The API's own make ci
	$(MAKE) -C api ci

web-build: ## Build the Nuxt image
	docker build -t sk-nuxt-django-web:local web

up: ## The whole stack on 127.0.0.1 (Nuxt on 14700, API on 14710)
	docker compose up -d --build --wait

down: ## Stop it and remove the volumes
	docker compose down -v --remove-orphans

smoke: ## The stack + one Playwright test through Nuxt to Django
	docker compose -p sk-nuxt-django-smoke up -d --build --wait --wait-timeout 300
	WEB_URL=http://127.0.0.1:14700 $(PNPM) exec playwright test; status=$$?; \
	  docker compose -p sk-nuxt-django-smoke down -v --remove-orphans; exit $$status

ci: setup lint typecheck test web-build api-ci ## What the PR pipeline runs (smoke runs separately: it needs browsers)
