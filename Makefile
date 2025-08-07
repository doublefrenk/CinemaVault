.PHONY: all up backend frontend docker-desktop dbeaver apps setup clean

all: apps wait-docker up 

up:
	docker-compose up

backend:
	./mvnw quarkus:dev

frontend:
	cd frontend && npm run dev


docker-desktop:
	open -a "Docker Desktop"

dbeaver:
	open -a "DBeaver"

apps: docker-desktop dbeaver
	@echo "Opening Docker Desktop and DBeaver..."

wait-docker:
	@echo "Waiting for Docker Desktop to start..."
	@while ! docker info > /dev/null 2>&1; do \
	echo "Docker is not ready yet, waiting 3 seconds..."; \
	sleep 3; \
	done
	@echo "Docker is ready!"

clean:
	@echo "Stopping all containers..."
	docker-compose stop
	@echo "Stopping backend and frontend..."
	pkill -f "quarkus:dev" || true
	pkill -f "npm run dev" || true
	pkill -f "vite" || true
	@echo "Cleaning Docker..."
	pkill -f "Docker Desktop" || true
	pkill -f "DBeaver" || true

help:
	@echo "Available targets:"
	@echo "  all         - Open apps, wait for Docker, start containers"
	@echo "  up          - Start docker-compose services"
	@echo "  backend     - Start Quarkus backend"
	@echo "  frontend    - Start React frontend"
	@echo "  apps        - Open Docker Desktop and DBeaver"
	@echo "  clean       - Stop containers and clean Docker, shut down apps"
	@echo "  help        - Show this help"
