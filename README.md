# Couplarr

An Android app to manage your media server from your phone. Couplarr talks directly to your own services, with no server or account in between.

[**Download the latest version**](https://github.com/Mickroz/Couplarr/releases/latest)

![Couplarr: movies, series library and series details](docs/screenshots.png)

> **Coming from ArrDeck?** Couplarr is the new name of ArrDeck. It installs as a separate app, so your settings don't move by themselves: make a backup in ArrDeck, restore it in Couplarr, then remove ArrDeck. Server agents keep working as they are. Links now start with `couplarr://` instead of `arrdeck://`, so use the new Pushover script and Seerr payload from `notifications.zip`, or replace the name in your own.

## What it does

- **Series and movies:** Sonarr and Radarr, with library, queue, history, manual import and your own filters
- **Music:** Lidarr, with artists, albums, queue, history and manual import
- **Books:** Chaptarr, for e-books and audiobooks, with authors, queue, history, missing books and manual import
- **Usenet:** SABnzbd and NZBGet
- **Torrents:** Transmission, qBittorrent, Deluge, uTorrent and rTorrent/ruTorrent
- **Subtitles:** Bazarr
- **Media players:** Plex, Emby, Jellyfin and Silo, to see who is watching what right now, what you have already watched and what was recently added
- **Watch activity:** Tracearr and Tautulli, with who is watching, history, statistics and watch time per user
- **Behind a sign-in:** custom headers per service, with ready-made fields for Authelia and Cloudflare Access
- **Requests:** Seerr, Overseerr and Jellyseerr
- **Search:** Newznab, Prowlarr, NZBHydra2, Jackett and Spotweb, all at once
- **Dashboard:** discover movies and series, music and books tabs, a calendar, what's coming up and the state of your servers. Or make a custom tab with exactly the cards you want
- **Notifications** from Sonarr, Radarr, Lidarr, Chaptarr and Seerr, when a download finishes or fails, and for new versions of Couplarr, even when the app is closed
- English and Dutch

You only connect what you use. The rest stays out of sight.

## Install

Requires Android 8 or newer.

1. Download [`Couplarr.apk`](https://github.com/Mickroz/Couplarr/releases/latest/download/Couplarr.apk) on your phone and open it.
2. Allow your browser to install apps if Android asks for it.
3. Open Couplarr, go to Settings and add your first service.

Or from a computer:

```bash
adb install -r Couplarr.apk
```

### Updates

Couplarr checks this page for a new version when you open it, at most every 6 hours, and shows you what's new. Tap Download, then open the file to install it. You can turn the check off under Settings > About Couplarr, or check yourself there.

## Downloads

Every [release](https://github.com/Mickroz/Couplarr/releases) has these files:

| File | What it is |
|---|---|
| `Couplarr.apk` | The app |
| `server-agent.zip` | Optional: shows processor and memory of your servers |
| `notifications.zip` | Optional: Pushover messages with links that open the app |
| `Couplarr-complete.zip` | Everything in one file |
| `ArrDeck.apk` | Only for people who still have ArrDeck: its last version, which helps you switch |

## Connect your services

| Service | Default address | Where to find the key or login |
|---|---|---|
| Sonarr | `http://server:8989` | Settings > General |
| Radarr | `http://server:7878` | Settings > General |
| Lidarr | `http://server:8686` | Settings > General |
| Chaptarr | `http://server:8789` | Settings > General |
| SABnzbd | `http://server:8080` | Config > General (the full API key, not the NZB key) |
| NZBGet | `http://server:6789` | Settings > Security (ControlUsername and ControlPassword) |
| Transmission | `http://server:9091` | Your login, if you use one |
| qBittorrent | `http://server:8080` | Login of the web version (4.1 or newer) |
| Deluge | `http://server:8112` | Password of the web version (deluge-web) |
| uTorrent | `http://server:8080` | Login of the Web UI, which has to be turned on |
| rTorrent | `http://server/rutorrent` or `http://server/RPC2` | Login of your web server, if you use one |
| Bazarr | `http://server:6767` | Settings > General |
| Seerr, Overseerr, Jellyseerr | `http://server:5055` | Settings > General |
| NZBHydra2 | `http://server:5076` | Config > Main |
| Tracearr | `http://server:3000` | Settings > API > Generate Key (starts with `trr_pub_`) |
| Tautulli | `http://server:8181` | Settings > Web Interface > API key |
| Plex | `http://server:32400` | X-Plex-Token of the owner, or empty if your network is allowed without auth in Plex |
| Emby | `http://server:8096` | API key from the advanced settings of the web version |
| Jellyfin | `http://server:8096` | API key from the dashboard of the web version |
| Silo | `http://server:8090` | API key of an administrator with the scopes `admin:monitor:read` and `catalog:read`. If you watch with another account, add a second key from that account with `catalog:read`. Scanning libraries only works with an unrestricted key |

- Using a URL base? Add it to the address: `http://server:8989/sonarr`.
- You can enter a second address for when you're away from home. The app picks the one that works. A VPN such as Tailscale is safer than opening a port.

### Behind Authelia or Cloudflare Access

Open the service in Couplarr, choose **Add header** and pick Authelia, Cloudflare or your own header. You can copy the headers to your other services with one tap.

- **Authelia:** the rule for the service must be `one_factor`, because a login in a header can't do a second factor. Services that already use the `Authorization` header themselves (NZBGet, Transmission, uTorrent, rTorrent, Tracearr, Jellyfin and Silo) send the login as `Proxy-Authorization`. For those, replace `HeaderAuthorization` with `HeaderProxyAuthorization` under `authn_strategies` in Authelia, or with `HeaderAuthRequestProxyAuthorization` for nginx.
- **Cloudflare Access:** create a service token and add a policy with the action **Service Auth** to the application.

## Server agent (optional)

Disk space already comes from Sonarr, Radarr, Lidarr, SABnzbd and NZBGet. To see processor and memory too, run this small read-only agent on the server. You need Docker with Compose.

Download `server-agent.zip`, unpack it on the server and run:

```bash
cd server-agent
echo "COUPLARR_TOKEN=$(openssl rand -hex 16)" > .env
docker compose up -d
cat .env
```

Then add the server in the app with the address `http://server:3190` and the token from `.env`. To follow more disks, see the examples in `compose.yaml`.

Keep the port on your home network or VPN. Don't expose it to the internet.

## Pushover with links to the app (optional)

These messages contain a link that opens the right movie, series, album or request in Couplarr. Download `notifications.zip`.

**Radarr, Sonarr and Lidarr**

1. Enter your Pushover app token and user key at the top of `couplarr-pushover.sh`.
2. Put the file somewhere these programs can reach, for example `/config` in Docker, and make it executable with `chmod +x couplarr-pushover.sh`.
3. Go to Settings > Connect > + > Custom Script, select the file, and turn on the grab, import and upgrade events.
4. Press Test.

**Seerr**

1. Go to Settings > Notifications > Webhook.
2. Enter `https://api.pushover.net/1/messages.json` as the webhook URL.
3. Use the contents of `seerr-pushover.json` as the JSON payload, with your own token and user key.

## Links

You can open Couplarr from any other app:

| Link | Opens |
|---|---|
| `couplarr://radarr?tmdbId=603` | A movie (`movieId`, Radarr's own number, also works) |
| `couplarr://sonarr?tvdbId=81189` | A series (`seriesId`, Sonarr's own number, also works) |
| `couplarr://lidarr?artistId=2` | An artist (`albumId` for an album), with Lidarr's own number |
| `couplarr://chaptarr?authorId=2` | An author (`bookId` for a book), with Chaptarr's own number |
| `couplarr://seerr?requestId=12` | A request (`issueId` for an issue) |
| `couplarr://sonarr/queue` | A tab: `library`, `queue`, `history` or `server` |
| `couplarr://torrents`, `couplarr://usenet`, `couplarr://search` | Whichever program you use for that |

The app lists all links for your own services under Settings > Links > Links to Couplarr. A link only opens a screen and never performs an action.

## Privacy

- Addresses, logins and API keys are stored encrypted on your phone and only sent to the service they belong to.
- There is no tracking and there are no ads.
- Couplarr contacts other sites for posters, the discovery and score sources you turn on, the logos of your indexers, and GitHub to check for updates.

## Good to know

Couplarr is an independent project. It isn't affiliated with or endorsed by any of the programs and sites named here. It uses TMDB and Trakt but is not endorsed or certified by them.

Found a problem? [Open an issue](https://github.com/Mickroz/Couplarr/issues) and mention your Android version, the version of Couplarr and the service. Leave out API keys and addresses.

All changes per version are in the [changelog](CHANGELOG.md).
