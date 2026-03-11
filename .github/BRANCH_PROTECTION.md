# Branch Protection Setup

After pushing this repo to GitHub, manually enable branch protection on `main`:

## Steps (GitHub → Settings → Branches → Add rule)

1. **Branch name pattern:** `main`
2. **Require a pull request before merging** ✅
   - Required approvals: 1
3. **Require status checks to pass** ✅
   - Add: `Run Tests`
   - Add: `Build Check`
4. **Require branches to be up to date** ✅
5. **Do not allow bypassing** ✅

## Branch Naming Conventions

| Branch prefix | Purpose             | Auto-PR |
|---------------|---------------------|---------|
| `feature/*`   | New features        | ✅      |
| `bug/*`       | Bug fixes           | ✅      |
| `release/*`   | Version releases    | ✅      |

## Workflow

```
feature/my-feature  ──→  (auto PR created)  ──→  CI runs tests  ──→  You review  ──→  Merge to main
```

Only **main** is the production branch. All work happens in feature/bug/release branches.
