# ArrDeck

An Android app to manage your media server from your phone. ArrDeck talks directly to your own services, with no server or account in between.

[**Download the latest version**](https://github.com/Mickroz/ArrDeck/releases/latest)

![ArrDeck: movies, series library and series details](docs/screenshots.png)

## What it does

- **Series and movies:** Sonarr and Radarr, with library, queue, history, manual import and your own filters
- **Usenet:** SABnzbd and NZBGet
- **Torrents:** Transmission, qBittorrent, Deluge, uTorrent and rTorrent/ruTorrent
- **Subtitles:** Bazarr
- **Requests:** Seerr, Overseerr and Jellyseerr
- **Search:** Newznab, Prowlarr, NZBHydra2, Jackett and Spotweb, all at once
- **Dashboard:** discover movies and series, a calendar, what's coming up and the state of your servers
- **Notifications** from Sonarr, Radarr and Seerr, and for new versions of ArrDeck, even when the app is closed
- English and Dutch

You only connect what you use. The rest stays out of sight.

## Install

Requires Android 8 or newer.

1. Download [`ArrDeck.apk`](https://github.com/Mickroz/ArrDeck/releases/latest/download/ArrDeck.apk) on your phone and open it.
2. Allow your browser to install apps if Android asks for it.
3. Open ArrDeck, go to Settings and add your first service.

Or from a computer:

```bash
adb install -r ArrDeck.apk
```

### Updates

ArrDeck checks this page for a new version at most once a day and shows you what's new. Tap Download, then open the file to install it. You can turn the check off under Settings > About ArrDeck, or check yourself there.

## Downloads

Every [release](https://github.com/Mickroz/ArrDeck/releases) has these files:

| File | What it is |
|---|---|
| `ArrDeck.apk` | The app |
| `server-agent.zip` | Optional: shows processor and memory of your servers |
| `notifications.zip` | Optional: Pushover messages with links that open the app |
| `ArrDeck-complete.zip` | Everything in one file |

## Connect your services

| Service | Default address | Where to find the key or login |
|---|---|---|
| Sonarr | `http://server:8989` | Settings > General |
| Radarr | `http://server:7878` | Settings > General |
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

- Using a URL base? Add it to the address: `http://server:8989/sonarr`.
- You can enter a second address for when you're away from home. The app picks the one that works. A VPN such as Tailscale is safer than opening a port.

## Server agent (optional)

Disk space already comes from Sonarr, Radarr, SABnzbd and NZBGet. To see processor and memory too, run this small read-only agent on the server. You need Docker with Compose.

Download `server-agent.zip`, unpack it on the server and run:

```bash
cd server-agent
echo "ARRDECK_TOKEN=$(openssl rand -hex 16)" > .env
docker compose up -d
cat .env
```

Then add the server in the app with the address `http://server:3190` and the token from `.env`. To follow more disks, see the examples in `compose.yaml`.

Keep the port on your home network or VPN. Don't expose it to the internet.

## Pushover with links to the app (optional)

These messages contain a link that opens the right movie, series or request in ArrDeck. Download `notifications.zip`.

**Radarr and Sonarr**

1. Enter your Pushover app token and user key at the top of `arrdeck-pushover.sh`.
2. Put the file somewhere Radarr and Sonarr can reach, for example `/config` in Docker, and make it executable with `chmod +x arrdeck-pushover.sh`.
3. Go to Settings > Connect > + > Custom Script, select the file, and turn on the grab, import and upgrade events.
4. Press Test.

**Seerr**

1. Go to Settings > Notifications > Webhook.
2. Enter `https://api.pushover.net/1/messages.json` as the webhook URL.
3. Use the contents of `seerr-pushover.json` as the JSON payload, with your own token and user key.

## Links

You can open ArrDeck from any other app:

| Link | Opens |
|---|---|
| `arrdeck://radarr?tmdbId=603` | A movie (`movieId`, Radarr's own number, also works) |
| `arrdeck://sonarr?tvdbId=81189` | A series (`seriesId`, Sonarr's own number, also works) |
| `arrdeck://seerr?requestId=12` | A request (`issueId` for an issue) |
| `arrdeck://sonarr/queue` | A tab: `library`, `queue`, `history` or `server` |
| `arrdeck://torrents`, `arrdeck://usenet`, `arrdeck://search` | Whichever program you use for that |

The app lists all links for your own services under Settings > Links. A link only opens a screen and never performs an action.

## Privacy

- Addresses, logins and API keys are stored encrypted on your phone and only sent to the service they belong to.
- There is no tracking and there are no ads.
- ArrDeck contacts other sites for posters, the discovery and score sources you turn on, the logos of your indexers, and GitHub to check for updates.

## Good to know

ArrDeck is an independent project. It isn't affiliated with or endorsed by any of the programs and sites named here. It uses TMDB and Trakt but is not endorsed or certified by them.

Found a problem? [Open an issue](https://github.com/Mickroz/ArrDeck/issues) and mention your Android version, the version of ArrDeck and the service. Leave out API keys and addresses.

All changes per version are in the [changelog](CHANGELOG.md).
