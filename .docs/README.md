**Secure Draft Token Utility**

```mermaid
sequenceDiagram
    participant Browser
    participant Backend
    participant MongoDB

    Browser->>Backend: Create draft request
    Backend->>Backend: Generate secure token
    Backend->>Backend: Hash token
    Backend->>MongoDB: Save token hash
    MongoDB-->>Backend: Draft created
    Backend-->>Browser: Return original token

    Browser->>Backend: Update draft with token
    Backend->>Backend: Hash received token
    Backend->>MongoDB: Find matching hash
    MongoDB-->>Backend: Authorized draft
    Backend-->>Browser: Draft updated
```
---

**Employee Draft Flow**

```mermaid
flowchart TD
    A[React Onboarding Form] --> B[Autosave API]
    B --> C[Express Backend]
    C --> D[EmployeeDraft Collection]
    D --> E[Restore Draft API]
    E --> A
    A --> F[Final Submit API]
    F --> G[Complete Validation]
    G --> H[Employee Collection]
    H --> I[Registered Employee]
```

---

**How Draft Retrival Works**

```mermaid
sequenceDiagram
    participant Browser
    participant Backend
    participant MongoDB

    Browser->>Backend: GET /api/employee-drafts


    Note over Browser,Backend: Browser automatically sends HttpOnly cookie
    Backend->>Backend: Read cookie token
    Backend->>Backend: SHA-256 hash token
    Backend->>MongoDB: Find draft by token hash
    MongoDB-->>Backend: Return matching draft
    Backend-->>Browser: Return formData and currentStep

```
