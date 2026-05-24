# Backend architecture — gym client app

This document is derived from the current **Expo / React Native** client (`screens/`, `components/`). No backend exists in-repo today; this defines a target architecture to support present UI flows and plausible next steps (sessions, coaching, subscriptions).

---

## 1. What the client implies (capability map)

| Area | UI surface | Backend needs |
|------|-------------|----------------|
| **Home** | Personalized greeting, streak, notifications entry | User profile; streak/events; notification prefs / device tokens |
| **Today's workout preview** (`TodayWorkOutCard`) | Focus day title, muscles, planned duration/kcal | Scheduled assignment for calendar day; aggregates from workout template |
| **Calories / macros** (`CalorieTrackerCard`) | Goal, eaten, remaining; carbs/fats/protein vs goals | Daily nutrition budget; meal/snack aggregates; macros per day |
| **Meals** (`MealsCard`) | Logged slots with thumbnails, progress vs goal count | Meal log entries per day with optional photo URL |
| **Water** (`WaterCounter`) | Consumed ML, goal, steps | Hydration ledger per calendar day |
| **Workouts tab** (`WorkoutsScreen`) | Week timeline, summary (time burn count level), exercises list | Program/calendar assignment; workout template → exercises sets/reps; optional media URLs |
| **Start workout** (CTAs) | Starts in-session flow (not wired) | **Workout session** lifecycle: started/paused/completed, per-set logging |
| **Progress** (`ProgressScreen`) | Time series: volume water calories weight week axis; KPI tiles; PRs | Rolled-up daily/weekly aggregates; exercise history for PR detection |
| **Profile** (`ProfileScreen`) | Placeholder center | Extended profile targets (goals units), coach link, billing later |

Charts are **preset SVGs** in the app today — backend should return **arrays of `{ date, value }`** (ISO date + numeric) aligned to user timezone/week boundaries.

---

## 2. High-level architecture (recommended starting point)

**Modular monolith** + **PostgreSQL**, with clear module boundaries matching domains below. Split services only when scale or teams demand it.

```mermaid
flowchart LR
  subgraph Clients
    RN[React Native App]
  end
  subgraph Edge
    API[HTTPS API REST or GraphQL]
    Auth[Auth / JWT issuer]
  end
  subgraph App["Modular monolith"]
    M1[Training]
    M2[Nutrition]
    M3[Progress analytics]
    M4[Identity notifications]
  end
  DB[(PostgreSQL)]
  OBJ[(Object storage)]
  RN --> Auth
  RN --> API
  API --> M1 & M2 & M3 & M4
  M1 & M2 & M3 & M4 --> DB
  M2 --> OBJ
```

- **REST** is simplest for RN (fetch/OpenAPI generators). **GraphQL** wins if screens need stitched reads (home dashboard) — optional BFF reads from same DB.
- **Object storage** (S3 / R2) for meal/workout thumbnails if not hotlinking CDN URLs only.
- **Background jobs** (optional): nightly rollups (`volume`, aggregates), streak recalculation, stale notification triggers — **cron** or queue worker alongside API.

---

## 3. Bounded contexts (domains)

### 3.1 Identity & profile

- **User**: id, email, display name, timezone, unit prefs (`kg/lb`), createdAt.
- **Profile targets** (later): calorie goal, macro split %, hydration goal ML, weekly workout target.
- **Auth**: OAuth2 passwordless or password + MFA; JWT access token + rotating refresh stored httpOnly via secure bridge if Web; RN uses **Bearer** tokens in memory + Keychain refresh pattern.

### 3.2 Training

- **Exercise library**: slug, names, muscle groups, equipment type, thumbnail URL *(client currently uses bundled images; backend can migrate to CDN keys)*.
- **Workout template**: ordered list `(exerciseRef, prescribedSets, prescribedReps, optional weight/rpe notes)`.
- **Program**: ordered weeks/days assigning templates (“Push day” on Mondays).
- **Calendar assignment**: resolves “today’s workout” per user/date (supports overrides/skip/reschedule).

**Sessions (live workouts)** — aligns with Start workout CTAs:

- **WorkoutSession**: `userId`, `templateId?`, `startedAt`, `endedAt`, `status` (`in_progress`, `completed`, `aborted`), `estimatedDurationSec`, `estimatedKcal`.
- **SetLog**: `sessionId`, `exerciseOrder`, `setIndex`, `reps`, `weightKg?`, `rpe?`, `completedAt`.

This powers **completed volume**, **avg duration**, and **sessions per week**.

### 3.3 Nutrition

Per **calendar day** in user TZ:

- **NutritionDailySummary**: `goalKcal`, `loggedKcal` (sum meals), totals for carbs/fats/protein grams *(goals configurable)*.
- **Meal**: `mealType`, `loggedAt`, `estimatedKcal?`, macro snapshot, **`photoUri`** *(client uses remote URLs)*, optional OCR/parsing later.

### 3.4 Hydration

- **HydrationDay**: cumulative ML for date; incremental **HydrationEvents** (+250 ml taps) optional for UX replay; aggregates can be summed for charts.

### 3.5 Progress & analytics

**Materialized or query-time aggregates**:

- Sessions count, duration sum, estimated volume (**sum(weight × reps)** from set logs) per week/day.
- PRs per exercise: **`max(est1rm or max weight)`** or simple max weight × reps heuristic; store **`PersonalRecord`** when exceeded.

Expose **series** for charts matching app presets:

| Series | Source |
|--------|--------|
| `weekly_volume` | Sum volume from sessions per week/day |
| `hydration_daily` | `HydrationDay.totalMl` |
| `calories_daily` | Net vs goal (`loggedKcal` / `goalKcal`) |
| `weight_daily` | Body weight checkpoints user logs *(not in RN yet)* |

Provide **timezone-aware week buckets** (`weekStartsOn: Monday` aligned with `WeekTimeline`).

### 3.6 Streaks & gamification

- **ActivityStreak**: consecutive days rule (training completed or logging threshold) computed from **`WorkoutSession.completed`** **or** **`NutritionDailySummary.logged`** — product decision.
- Expose **`currentStreak`**, **`longestStreak`** on `/me` summary for Home header pill.

### 3.7 Notifications *(stub UI)*

- **DeviceRegistration**: Expo push tokens; **`NotificationCampaign`** deferred.

---

## 4. Canonical API sketches (REST)

Prefixes: `/v1`; all scoped by auth **userId** unless admin.

### Identity & dashboard

```
GET    /me
GET    /me/dashboard          # aggregates for Home: greeting, streak, todayWorkout snippet, hydration + nutrition mini
PATCH  /me/profile
```

### Training

```
GET    /training/calendar?from=&to=
GET    /training/day/{yyyy-mm-dd}
GET    /training/workouts/{templateId}

POST   /training/sessions
PATCH  /training/sessions/{id}/complete
POST   /training/sessions/{id}/sets
GET    /training/exercises?query=
```

### Nutrition & hydration

```
GET    /nutrition/day/{yyyy-mm-dd}
PUT    /nutrition/day/{yyyy-mm-dd}/macros     # optional goals overrides
POST   /nutrition/meals                         # multipart for photo upload or URL payload
PATCH  /nutrition/meals/{id}

GET    /hydration/day/{yyyy-mm-dd}
POST   /hydration/day/{yyyy-mm-dd}/increment    # step ml or absolute set
PUT    /hydration/day/{yyyy-mm-dd}/goal
```

### Progress

```
GET    /progress/kpis                           # tiles: sessions/week, volume sum, avg duration
GET    /progress/series?metric=weekly_volume|hydration_daily|calories_daily|weight_daily&granularity=day&bucketCount=28
GET    /progress/prs                            # recent PersonalRecord rows
POST   /progress/weight                         # body weight log (future screen)
```

**Contract shape for charts** *(replace client dummy)*:

```json
{
  "metric": "hydration_daily",
  "timezone": "Europe/Berlin",
  "granularity": "day",
  "points": [{ "bucketStart": "2026-01-06T00:00:00+01:00", "value": 1650 }]
}
```

---

## 5. Data model sketch (PostgreSQL-centric)

Minimal tables/modules:

- `users`, `profiles`, `sessions` (JWT / refresh store if server-side rotation)
- `exercises`, `workout_templates`, `program_assignments`
- `workout_sessions`, `set_logs`
- `nutrition_daily`, `meal_entries`
- `hydration_daily`, `hydration_logs` *(optional)*  
- `body_weight_entries`
- `personal_records`
- `streak_snapshots` or compute on read
- `notification_devices`

Indexing: `(user_id, logged_date)` composites for day-scoped nutrition/hydration; `(user_id, started_at DESC)` for sessions.

---

## 6. Non-functional checklist

| Concern | Direction |
|---------|-----------|
| **Security** | OWASP baseline; bcrypt/argon2 if passwords; rate limits on auth; sanitize image uploads |
| **Privacy** | GDPR export/delete user; DPIA light for health-ish data |
| **Performance** | Paginate histories; Redis cache `/me/dashboard`; precompute aggregates for Progress |
| **Reliability** | Idempotent hydration increments (client-provided IDs) optional |
| **Observability** | Structured logs, trace IDs, metrics on session start/complete latency |

---

## 7. Suggested phased delivery

1. **M1**: Auth + `/me` + training **calendar + templates** matching Workouts UI (hardcoded RN list → API).
2. **M2**: **WorkoutSession** CRUD + set logging (unblocks real volume KPIs).
3. **M3**: Nutrition summary + hydration day APIs (parity with Home).
4. **M4**: Progress **series + PRs + KPI** endpoints; wire RN charts to real payloads.
5. **M5**: Uploads streaks notifications subscriptions.

---

## 8. Out of scope (unless product expands)

Wearable ingestion, coach/multi-tenant orgs, social feed, realtime group classes, payment — would add services and tenancy model.

---

*Generated from repository scan (`App.tsx`, `screens/*`, `components/*`). Update this doc when new surfaces ship.*
