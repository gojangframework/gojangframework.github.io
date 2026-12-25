---
id: authentication-authorization
title: "Authentication and Authorization"
sidebar_label: "Authentication & Authorization"
description: "Deep dive into Gojang authentication, sessions, email verification, password reset, authorization middleware, and security patterns."
---

# Authentication & Authorization Deep Dive

This comprehensive guide covers authentication and authorization in Gojang, from basic login flows to advanced permission systems.

## Overview

Gojang includes a complete authentication and authorization system with:
- 🔐 Session-based authentication
- 👥 User management
- 🔒 Password hashing with Argon2id
- 🛡️ CSRF protection
- 🎫 Token-based sessions
- 🚪 Middleware-based access control
- 👮 [Database-backed roles and permissions](./authorization.md)

**Key Components:**
- `app/gojang/http/handlers/auth.go` - Authentication handlers
- `app/gojang/http/middleware/auth.go` - Authentication middleware
- `app/gojang/utils/password.go` - Password hashing utilities
- `app/schema/user.go` - User model schema

---

## Authentication System

### User Model

The User model includes fields for authentication and an edge to role assignments. This is an abbreviated schema; the actual model also includes verification and reset tokens, timestamps, and indexes:

```go
// app/schema/user.go
type User struct {
    ent.Schema
}

func (User) Fields() []ent.Field {
    return []ent.Field{
        field.UUID("id", uuid.UUID{}).Default(uuid.New),
        field.String("email").
            Unique().
            NotEmpty(),
        
        field.String("password_hash").
            Sensitive(),  // Not exposed in API responses
        
        field.Bool("is_active").
            Default(true),
        
        field.Bool("is_staff").
            Default(false), // Legacy migration input only
        field.Bool("is_superuser").
            Default(false),
        field.Bool("is_email_verified").
            Default(false),
        
        field.Time("last_login").
            Optional(),
        
        field.Time("created_at").
            Default(time.Now).
            Immutable(),
    }
}
```

**Field Explanations:**
- `email` - Unique identifier for login
- `password_hash` - Argon2id password hash (never store plaintext!)
- `is_active` - Allows disabling accounts without deletion
- `is_staff` - Legacy first-sync input; no ongoing authorization effect
- `is_superuser` - Grants all registered permissions to active, verified accounts; exclusively controls access management
- `is_email_verified` - Required to exercise role grants
- `role_assignments` - Ent edge to the user’s role assignments (defined in `Edges()`)
- `last_login` - Track user activity
- `created_at` - Account creation timestamp

---

## Password Security

### Hashing Passwords

Gojang uses Argon2id. Call the shared helpers so password hashes use the same
parameters throughout the application. The defaults use 64 MiB of memory,
three iterations, two lanes, a 16-byte salt, and a 32-byte key.

```go
import "github.com/gojangframework/gojang/app/gojang/utils"

// Hash a password
hash, err := utils.HashPassword("user-password")
if err != nil {
    // Handle error
}

// Pass hash into the transactional account creation flow.
// The built-in registration and user editors also assign Member.
```

### Verifying Passwords

```go
// Check if password matches hash
match, err := utils.CheckPassword(user.PasswordHash, "user-password")
if err != nil {
    // Handle error
}

if !match {
    // Invalid password
    return errors.New("invalid credentials")
}

// Password is valid, proceed with login
```

For custom account creation, use `authz.AssignMember(ctx, tx.Client(), id)`
in the same transaction when provisioning a Member account. See
[the RBAC guide](./authorization.md#upgrade-from-062). Mark the password hash as sensitive in the Ent schema. Keep plaintext passwords
and password hashes out of responses and logs. Use
[the shared password helpers](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/app/gojang/utils/password.go) for both hashing
and verification.

---

## Session Management

### Session Configuration

Sessions are managed using [alexedwards/scs](https://github.com/alexedwards/scs):

```go
// app/gojang/http/middleware/session.go
func NewSessionManager(cfg *config.Config) *scs.SessionManager {
    sessionManager := scs.New()
    sessionManager.Lifetime = cfg.SessionLifetime  // Default: 24 hours
    sessionManager.Cookie.Name = "session_id"
    sessionManager.Cookie.HttpOnly = true          // Prevent XSS access
    sessionManager.Cookie.Secure = !cfg.Debug      // HTTPS only in production
    sessionManager.Cookie.SameSite = 2             // Lax mode
    sessionManager.Cookie.Path = "/"
    sessionManager.IdleTimeout = 30 * time.Minute  // Auto-logout after inactivity
    
    return sessionManager
}
```

**Cookie Settings Explained:**
- `HttpOnly: true` - Prevents JavaScript access (XSS protection)
- `Secure: true` - Only send over HTTPS in production
- `SameSite: Lax` - CSRF protection while allowing navigation
- `IdleTimeout` - Automatic logout after inactivity

### Storing Session Data

```go
// Store user ID in session after successful login
sessionManager.Put(ctx, "user_id", userID.String())

// Renew token to prevent session fixation attacks
sessionManager.RenewToken(ctx)

// Retrieve user ID from session
userID := sessionManager.GetString(ctx, "user_id")

// Remove session data (logout)
sessionManager.Destroy(ctx)
```

**Session Lifecycle:**
1. **Login** - Store user_id, renew token
2. **Request** - Load user from session
3. **Idle timeout** - Auto-destroy after 30 minutes inactivity
4. **Logout** - Explicitly destroy session
5. **Expired** - Auto-cleanup after 24 hours

---

## Authentication Flow

### Registration

`RegisterPOST` validates the form and verifies reCAPTCHA when configured. It
hashes the password with Argon2id, creates an unverified account, starts a
session, and attempts to send a verification email. Successful registration
navigates to `/register-verify-email`.

### Login

`LoginPOST` verifies the password, checks that the account is active, and
renews the session token. An unverified account is sent to the verification
page. Failed sign-ins use a generic message when the credentials do not match.

### Logout

`LogoutPOST` destroys the session and sends the browser to the home page.
Logout remains a POST route protected by CSRF middleware.

### HTMX 4 responses

The auth handler sets `HX-Redirect` for HTMX requests that need a full browser
navigation, and uses HTTP 303 for native forms. The shared HTMX bootstrap sets
the CSRF header. Native forms use their hidden token. Request-wide CSRF and
rate-limit failures update the shared alert region. reCAPTCHA forms reset their
submission state on `htmx:finally:request`, including after a failed request.

See the [auth handler](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/app/gojang/http/handlers/auth.go) and
[HTMX integration guide](htmx-patterns.md#validation-and-failures).

---

## Authorization Middleware

### RequireAuth - Basic Authentication

`RequireAuth` loads the session's user, checks active and verified status,
and adds the user and resolved authorization principal to the request context. For missing sign-in or email
verification, an HTMX request receives HTTP 401 with `HX-Redirect` to
`/login` or `/register-verify-email`. Native navigation receives HTTP 303 for
those redirects. Use the [middleware implementation](https://github.com/gojangframework/gojang/blob/3f1c3605328c79f39821c652cf24df69f1636c58/app/gojang/http/middleware/auth.go)
when changing this flow.

**Usage:**
```go
// Protect a single route
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sessionManager, dbClient))
    r.Get("/dashboard", handler.Dashboard)
})

// Protect multiple routes
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sessionManager, dbClient))
    
    r.Get("/profile", handler.Profile)
    r.Get("/settings", handler.Settings)
    r.Post("/settings", handler.SettingsUpdate)
})
```

### LoadUser - Optional Authentication

`LoadUser` loads the session's UUID-backed user and resolves its authorization
principal for public pages. Inactive or deleted accounts lose their session;
unverified accounts cannot exercise permission grants. It allows anonymous
requests to continue. Use the built-in middleware rather than a custom loader.

```go
r.Group(func(r chi.Router) {
    r.Use(middleware.LoadUser(sessionManager, dbClient))
    r.Get("/", handler.Home)
    r.Get("/about", handler.About)
})
```

<span id="requirestaff---admin-authorization"></span>

### RequirePermission - Permission Authorization

Chain authentication before checking a registered permission. Missing grants
return HTTP 403. `RequireStaff` and `RequireStaffOrAdmin` are compatibility
wrappers for `admin.access` and `users.view` respectively; neither checks
`IsStaff`. Use a resource or action-specific permission for custom routes.

```go
// Register reports.export in app/access/permissions.go first.
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sessionManager, dbClient))
    r.With(middleware.RequirePermission("reports.export")).
        Post("/reports/export", handler.Export)
})
```

The framework's admin routes enforce workspace entry, model view, and each
mutation separately. Only superusers can manage roles or assignments. See the
[RBAC guide](./authorization.md) for registration and synchronization.

### GetUser - Retrieve Current User

```go
func GetUser(ctx context.Context) *models.User {
    user, _ := ctx.Value(userContextKey).(*models.User)
    return user
}
```

**Usage in handlers:**
```go
func (h *Handler) MyProfile(w http.ResponseWriter, r *http.Request) {
    // Get current user from context
    user := middleware.GetUser(r.Context())
    
    // Use user data
    h.Renderer.Render(w, r, "profile.html", &renderers.TemplateData{
        Data: map[string]interface{}{
            "User": user,
        },
    })
}
```

**Usage in templates:**
```html
{{if .User}}
    <p>Welcome, {{.User.Email}}!</p>
    {{if can .Auth "admin.access"}}
        <a href="/admin">Admin Panel</a>
    {{end}}
{{else}}
    <a href="/login">Login</a>
{{end}}
```

---

## Route Protection Patterns

### Public Routes
No authentication required:

```go
// Public routes
r.Get("/", handler.Home)
r.Get("/about", handler.About)

// Auth routes (public)
r.Get("/login", authHandler.LoginGET)
r.Post("/login", authHandler.LoginPOST)
r.Get("/register", authHandler.RegisterGET)
r.Post("/register", authHandler.RegisterPOST)
```

### Protected Routes
Authentication required:

```go
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sessionManager, dbClient))
    
    // All routes in this group require login
    r.Get("/dashboard", handler.Dashboard)
    r.Get("/profile", handler.Profile)
    r.Post("/profile", handler.ProfileUpdate)
    
    // Logout must be POST
    r.Post("/logout", authHandler.LogoutPOST)
})
```

### Admin Routes
The framework checks `admin.access` and individual model permissions:

```go
// Framework admin routes.
r.Mount("/admin", admin.AdminRoutes(adminHandler, sessionManager, dbClient))

// Canonical workspace URLs are /admin/t/{resource}; legacy /admin/{model}
// URLs redirect into the workspace.
```

### Mixed Routes

Public reads can coexist with protected writes. The built-in post routes use the
generated create grant and perform resource-aware authorization for edits and deletes.

```go
r.Group(func(r chi.Router) {
    r.Get("/", handler.Index) // public
    r.Group(func(auth chi.Router) {
        auth.Use(middleware.RequireAuth(sessionManager, dbClient))
        auth.With(middleware.RequirePermission("posts.create")).Get("/new", handler.New)
        auth.With(middleware.RequirePermission("posts.create")).Post("/", handler.Create)
        auth.Get("/{id}/edit", handler.Edit)    // handler checks edit grant and ownership
        auth.Put("/{id}", handler.Update)       // handler also enforces predicate on write
        auth.Delete("/{id}", handler.Delete)   // handler checks delete grant and ownership
    })
})
```

## Advanced Patterns

### Custom Permissions

Register custom actions in `app/access/permissions.go`, which is shared by
the web and permission command entry points.

```go
authz.Register("reports.export", "Export department reports")
```

Use `authz.Can(ctx, "reports.export")`, `authz.CanAny` or `authz.CanAll` in Go.
Synchronize the permission catalog and assign the grant before using it.
Use `{{if can .Auth "reports.export"}}…{{end}}` in templates. The server must
enforce permissions regardless of whether a button is visible.

### Resource-Based Authorization

A role grant does not automatically filter Ent queries. For example, a user with
`posts.update_own` may update only their own posts; `posts.update` grants
editing other users' posts. Check the actor and the relevant permission, constrain
the write by ownership, and handle missing or changed records. The delete path
requires its own grant. Follow the [built-in posts implementation](https://github.com/gojangframework/gojang/tree/3f1c3605328c79f39821c652cf24df69f1636c58/app/posts).
Filter visibility before search, count, sort and pagination.

### Role-Based Access Control (RBAC)

Since v0.7, Gojang provides roles, permission records, role grants and user role
assignments out of the box. A user's effective permissions are the union of
unexpired active role grants, evaluated on each request. Missing or unknown
permissions are denied. Superusers have all registered permissions, and only
superusers can edit roles and assign or revoke access.

See [Role-based access control](./authorization.md) for the full developer and
administrator workflows, generated CRUD keys, model boundaries, and upgrade
instructions.

---

## Security Best Practices

### ✅ DO

1. **Hash passwords** with the shared Argon2id helper
   ```go
   hash, _ := utils.HashPassword(password)
   ```

2. **Use HTTPS in production** (cookie Secure flag)
   ```go
   sessionManager.Cookie.Secure = !cfg.Debug
   ```

3. **Renew session tokens** after login
   ```go
   sessionManager.RenewToken(ctx)
   ```

4. **Use HttpOnly cookies** (prevent XSS)
   ```go
   sessionManager.Cookie.HttpOnly = true
   ```

5. **Implement idle timeout** (auto-logout)
   ```go
   sessionManager.IdleTimeout = 30 * time.Minute
   ```

6. **Check is_active flag** before allowing login
   ```go
   if !user.IsActive {
       return errors.New("account inactive")
   }
   ```

7. **Use generic error messages** (prevent user enumeration)
   ```go
   errors := map[string]string{
       "general": "Invalid email or password",
   }
   ```

8. **Protect logout with POST** (not GET)
   ```go
   r.Post("/logout", handler.LogoutPOST)
   ```

9. **Validate on server** (never trust client)
   ```go
   if email == "" || password == "" {
       return errors.New("validation failed")
   }
   ```

10. **Load user on each request** (check if still active/exists)
    ```go
    user, err := client.User.Get(ctx, userID)
    if err != nil || !user.IsActive {
        sm.Destroy(ctx)
        // Redirect to login
    }
    ```

### ❌ DON'T

1. **Don't store plaintext passwords** - Always hash
2. **Don't expose password hashes** - Mark fields as Sensitive()
3. **Don't reveal user existence** - Use generic error messages
4. **Don't skip session renewal** - Prevents session fixation
5. **Don't trust client data** - Always validate server-side
6. **Don't use GET for logout** - Use POST to prevent CSRF
7. **Don't skip CSRF protection** - Use built-in middleware
8. **Don't log sensitive data** - Passwords, tokens, etc.
9. **Don't allow weak passwords** - Implement password requirements
10. **Don't forget rate limiting** - Prevent brute force attacks

---

## Testing Authentication

### Unit Tests

Test password hashing:

```go
func TestHashPassword(t *testing.T) {
    password := "testpassword123"
    
    hash, err := utils.HashPassword(password)
    if err != nil {
        t.Fatalf("HashPassword failed: %v", err)
    }
    
    if hash == password {
        t.Error("Hash should not equal plaintext")
    }
    
    match, err := utils.CheckPassword(hash, password)
    if err != nil || !match {
        t.Error("Password verification failed")
    }
}
```

Test middleware:

```go
func TestRequireAuth_NotLoggedIn(t *testing.T) {
    // Create test request without session
    req := httptest.NewRequest("GET", "/protected", nil)
    rec := httptest.NewRecorder()
    
    // Create handler with middleware
    handler := middleware.RequireAuth(sessionManager, client)(
        http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
            w.WriteHeader(http.StatusOK)
        }),
    )
    
    handler.ServeHTTP(rec, req)
    
    // Should redirect to login
    if rec.Code != http.StatusSeeOther {
        t.Errorf("Expected redirect, got %d", rec.Code)
    }
}
```

### Integration Tests

Test complete login flow:

```go
func TestLoginFlow(t *testing.T) {
    // 1. Register user
    password := "testpass123"
    hash, _ := utils.HashPassword(password)
    
    user, err := client.User.Create().
        SetEmail("test@example.com").
        SetPasswordHash(hash).
        Save(ctx)
    
    if err != nil {
        t.Fatal(err)
    }
    
    // 2. Attempt login
    form := url.Values{}
    form.Set("email", "test@example.com")
    form.Set("password", password)
    
    req := httptest.NewRequest("POST", "/login", strings.NewReader(form.Encode()))
    req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
    rec := httptest.NewRecorder()
    
    authHandler.LoginPOST(rec, req)
    
    // 3. Verify redirect
    if rec.Code != http.StatusSeeOther {
        t.Errorf("Expected redirect, got %d", rec.Code)
    }
    
    // 4. Verify session created
    // Check session cookie, etc.
}
```

---

## Common Issues & Solutions

### Issue: Session Lost After Server Restart

**Problem:** Users are logged out when server restarts

**Solution:** Use persistent session store (Redis, database)

```go
import "github.com/alexedwards/scs/mysqlstore"

// Use MySQL for session storage
sessionManager.Store = mysqlstore.New(db)
```

### Issue: "Invalid CSRF Token"

**Problem:** Forms return CSRF errors

**Solution:** Ensure CSRF token is included in forms

```html
<input type="hidden" name="csrf_token" value="{{.CSRFToken}}">
```

And CSRF middleware is enabled:

```go
r.Use(middleware.CSRF(csrfSecret))
```

### Issue: User Enumeration

**Problem:** Different errors reveal if email exists

**Solution:** Use generic error messages

```go
// ❌ DON'T
if !userExists {
    return "User not found"
}
if !passwordMatch {
    return "Wrong password"
}

// ✅ DO
return "Invalid email or password"
```

### Issue: Session Fixation

**Problem:** Attacker can steal sessions

**Solution:** Always renew token after login

```go
sessionManager.RenewToken(ctx)
```

---

## Next Steps

- ✅ **Implement:** Add authentication to your custom features
- ✅ **Secure:** Review security best practices
- ✅ **Test:** Write tests for authentication flows
- ✅ **Read:** [Deployment Guide](./deployment-guide.md) for production setup
- ✅ **Explore:** Check `app/gojang/http/middleware/auth.go` for more details

---

## Quick Reference

### Common Functions

```go
// Password hashing
hash, err := utils.HashPassword(password)
match, err := utils.CheckPassword(hash, password)

// Session management
sessionManager.Put(ctx, "user_id", id.String())
userID := sessionManager.GetString(ctx, "user_id")
sessionManager.RenewToken(ctx)
sessionManager.Destroy(ctx)

// Get current user
user := middleware.GetUser(ctx)
```

### Middleware Chain

```go
// Public route
r.Get("/public", handler.Public)

// Protected route
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sm, client))
    r.Get("/protected", handler.Protected)
})

// Custom action protected by a registered permission
r.Group(func(r chi.Router) {
    r.Use(middleware.RequireAuth(sm, client))
    r.With(middleware.RequirePermission("reports.export")).Post("/reports/export", handler.Export)
})
```

---

Happy coding securely! 🔐


For v0.8 CSV and bulk operations, opt in at the model registration and assign [operation-specific grants](./authorization.md#workspace-data-operations-in-08) as well as the standard resource grants.
