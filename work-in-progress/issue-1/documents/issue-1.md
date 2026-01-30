# GitHub Issue #1: Create Hello World API

**Repository:** rajatprakash77/coweave-hello-api
**Issue Number:** #1
**Status:** Open
**Created By:** rajatprakash77 (Owner)
**Created:** January 30, 2026

---

## Summary

This tutorial project requires building a Node.js Express API with two endpoints and containerization support for the CoWeave AI Platform.

## Key Requirements

### Functional Requirements:
- `GET /greet?name={name}` endpoint with validation for missing/empty names
- `GET /health` endpoint returning status and ISO timestamp
- Proper error handling with 400/404/500 responses

### Technical Stack:
- Node.js (v18+) with Express framework
- Jest testing with 80%+ coverage
- Docker support (node:18-alpine base image)
- Kubernetes deployment manifest

### Project Deliverables:
- Server application with input validation
- Comprehensive test suite covering edge cases
- Production-ready Docker configuration
- Kubernetes deployment resources
- Complete README documentation

## Acceptance Criteria

The implementation must validate that:
1. Personalized greetings work correctly
2. Parameter validation triggers appropriate errors
3. The health endpoint functions properly
4. Testing requirements are met (80%+ coverage)
5. Both containerization options (Docker and Kubernetes) succeed
