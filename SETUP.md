# Akshat6111 profile

Create a public repository named **Akshat6111** under **Akshat6111**. Upload the contents of this folder to its root, including the hidden .github folder. Keep README.md at the root. If you use GitHub Desktop, copy the files into your cloned repo, commit and push.

Open **Actions → Refresh profile**. The first push should start a run. You can also choose **Run workflow** on the default branch. If a push is denied, check that the repository permits GitHub Actions to write contents and that the branch permits the bot to push. No personal tokens are needed.

The schedule requests 06:00 IST daily. Times can drift. The script checks the public GitHub contribution calendar over the last 365 displayed days, counts public repositories by primary language and fetches LeetCode's public profile data. It counts Easy, Medium and Hard independently. Both the ring and bars show each difficulty's share of the total. The calendar uses LeetCode's active days and streak fields.

The city upgrades at 51, 101, 251, 501 and 1,001 contributions. It can shrink when old activity leaves the window. At up to 20 repos, each tower represents one repo. Beyond that, 20 towers show the language mix. LeetCode badges unlock at 250, 500, 750 and 1,000 solved.

The checked dates are in Indian time. A failed source keeps its last good values and date while the other can still refresh. Check failed runs in Actions. Public endpoints and page markup may change. Daily runs reuse unchanged images. Edit the intro freely and keep the stats markers in README.md.

For local use with Node 22, npm, Bash, curl and FFmpeg, run `npm ci --ignore-scripts`, then `npm test`. Use `npm run preview` to regenerate from saved values or `npm run update` to fetch live values.
