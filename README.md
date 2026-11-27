# CineDrop Configuration Distribution (B1)

Master remote configuration system hosted on GitHub CDN via `raw.githubusercontent.com`.

## Configuration Profiles
- **`config/default.json`**: Standard production configuration loaded automatically on app launch. Contains pre-whitelisted movie & anime providers (MultiMovies, HiAnime, AnimePahe), default timeouts, and battery-optimized concurrency (max 2).
- **`config/advanced.json`**: High-performance profile with 4K torrent streaming (TorraStream), StremioX, Debrid support, and relaxed timeouts for power users.
- **`config/lite.json`**: Optimized for entry-level devices or constrained bandwidth; limits concurrency to 1 and locks default playback quality to 720p.

## Zero-Redeployment Updates
1. Edit JSON on GitHub.
2. App checks every 24 hours (or on refresh).
3. If a source goes down or a new plugin is whitelisted, update `default.json` and all clients automatically synchronize without requiring an APK update.
