# Creator Card Microservice API

A RESTful microservice API for managing Creator Cards—shareable profiles for creators to showcase links and service rates. Built with Node.js, Express, and MongoDB.

This project is an assessment implementation for the **Resilience 17 Venture Studio** Node.js Backend Engineer role.

## Features

- **Create Creator Cards**: Validate complex nested payloads (service rates, links) using a custom Validation Schema Layer (VSL).
- **Public Card Retrieval**: Fetch published cards publicly using an auto-generated unique slug. Drafts and private cards are protected.
- **Access Control**: Private cards are protected by an alphanumeric 6-character access code.
- **Soft Deletes**: Cards are safely soft-deleted and removed from public access.
- **Custom Error Handling**: Domain-specific error codes (e.g., `SL02`, `AC01`, `NF01`, `PR01`) mapped cleanly to appropriate HTTP status codes.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/creator-cards` | Create a new creator card. Generates a unique slug if omitted. |
| `GET`  | `/creator-cards/:slug` | Retrieve a card. Pass `?access_code=` for private cards. |
| `DELETE` | `/creator-cards/:slug` | Delete a card using the `creator_reference`. |

## Project Structure

This API strictly adheres to the provided `repository-service-endpoint` architecture template.

- `endpoints/creator-cards/`: Express route handlers parsing requests.
- `services/creator-cards/`: Pure business logic, handling status checks, access codes, and throwing domain errors.
- `repository/creator-card/`: Database abstraction layer handling soft-deletes and Mongoose queries.
- `models/`: Mongoose schemas with paranoid soft-delete enabled.
- `specs/`: Declarative Validation Schema Layer (VSL) definitions enforcing data integrity.
- `messages/`: Centralized domain error messages mapped to strict error codes.

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=8811
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/creator-cards-db
   ```

3. **Run the server**:
   ```bash
   npm run dev
   ```

## Design Decisions
- **Deterministic Schemas**: The `service_rates` object dynamically defaults to `{ currency: null, rates: [] }` if missing, creating a highly predictable API schema for clients.
- **Identifier Masking**: Responses strictly serialize internal `_id` into `id`, preventing MongoDB implementation leakage.
- **Consistent Error Handing**: The template's custom `PERMERR` was aliased to a cleaner `PR01` HTTP 403 Forbidden error code to perfectly match the API's custom two-letter, two-number error conventions.

---
*Built with ❤️ for the Resilience 17 Assessment.*
