# Hidden: Team page and Chief Advisor

Hidden at the owner's request on 2026-12-24, for a while. `/team` redirects to `/about` with a temporary (302) redirect.

To restore:

1. `git mv src/app/_team src/app/team` and `git mv docs/hidden/team-images public/images/team`
2. Remove the `/team` line from `public/_redirects`.
3. Uncomment every line marked `hidden: team` (`grep -rn "hidden: team" src`).
4. Restore the tests changed in the commit that hid the page.
5. Run `npm run check`.
