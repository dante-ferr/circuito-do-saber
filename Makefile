run:
	docker compose up --build

up:
	docker compose up --build -d

down:
	docker compose down -v

dev:
	npm ci && npm run dev

build:
	npm ci && npm run build

.PHONY: run up down dev build
