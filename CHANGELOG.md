# Changelog

## 1.45.1 (2027-01-02)

- Headings in the library, such as December 2026 when you sort by date. Also for year, network, genre, score and profile. Tap a heading to fold that group.
- Month headings for everything coming up and recently downloaded.
- New ways to sort in Sonarr: next episode, network, score, profile and genre. In Radarr: downloaded on, cinema, digital, score, popularity, profile and genre.
- Turn headings off at the bottom of the Sort menu.

## 1.45.0 (2027-01-02)

- Notifications from Chaptarr: book downloaded, failed or found.
- Notifications when a download is finished or has failed, from SABnzbd, NZBGet and all torrent clients. Turn them on per client in Settings > Notifications.
- By default, a download client only reports what you added yourself, so you get nothing twice with Sonarr or Radarr.
- Manual import for Chaptarr, from a folder or from a download that got stuck.
- Scan libraries from the page of a media server: Plex, Emby, Jellyfin and Silo.

## 1.44.0 (2027-01-02)

- New kind of dashboard tab: Custom tab. Choose from all cards of Movies, Series, Music, Books and Overview, in the order you like.
- Create one in Settings > Dashboard and menu > Dashboard > Add tab.
- Choose your country under Discovery and scores, for what is in cinemas, release dates, age ratings and where to stream.

## 1.43.0 (2027-01-02)

- Custom headers per service, indexer, media player and server. This way Couplarr also works when there is another sign-in in front.
- For Authelia, enter your username and password; for Cloudflare Access, the Client ID and Client Secret. Enter any other header yourself.
- Copy headers from another service with one tap. They are also sent for posters and notifications.
- If a service redirects you to a sign-in page, the message now tells you what to do.

## 1.42.1 (2027-01-02)

- Lidarr and Chaptarr can now be sorted by everything their web version offers, such as profile, next album or book, number and progress.
- Reverse the order in any library by choosing the same sort again. An arrow shows the direction.
- Your own filters from Chaptarr are now in the app too.
- Seerr: filters Approved, Completed, Unavailable and Deleted for requests. Sort requests and issues by newest or last modified.
- Choose which tab each service opens with: Settings > Menu and start screen.

## 1.42.0.1 (2027-01-02)

- Plex now has its own gold logo. Couplarr gets it from the main address of your server.

## 1.42.0 (2027-01-02)

- Chaptarr is here, for your e-books and audiobooks. Connect it under Settings > Services and indexers > Add service.
- Browse your authors and books, choose what to monitor per format, search what is missing or pick a release yourself. Add authors and single books with the plus button.
- Queue, history, missing books and server status, just like Sonarr and Radarr. New books are also in the calendar.
- New Books tab for the dashboard with what is coming up, what is downloading and what just came in.
- The Plex logo is now gold instead of white.

## 1.41.0 (2027-01-02)

- Connect Tautulli to see what gets watched on your Plex server: Settings > Services and indexers > Add service.
- You get the same tabs as with Tracearr: Watching, History, Statistics and Users.
- If you have Tautulli connected but no media player, the Watching tab and the Active streams card work too.

## 1.40.0 (2027-01-02)

- Connect Plex as a media player: who is watching, and the eye on what you have watched. It also works without a Plex account, if your home network is allowed in Plex.
- Media players now show their own logo. Couplarr gets it from your server by itself.
- Each media server has its own page with the version, who is watching, what was recently added and how much is on it. Tap a server at the bottom of the Watching tab.

## 1.39.1 (2027-01-02)

- Silo: if you watch with an account other than the administrator, you can now enter a second key. It lets you choose the profiles of that account for the eye on what you have watched.
- If you only have a key from a regular account, enter only that second one. You then see what you have watched, but not who is watching.

## 1.39.0 (2027-01-02)

- Connect Tracearr for a page of its own about what gets watched: Settings > Services and indexers > Add service.
- Watching: who is watching on all your servers, and whether Tracearr can reach those servers.
- History: what was watched, by whom, when and how far. Filter by movies, series, music or a single viewer, and open a title directly in Radarr or Sonarr.
- Statistics over 7 days, 30 days or a year: per day, weekday and hour, the most watched movies and series, devices and how it was played.
- Users: watch time per person, with the genres they watch most.
- If you have Tracearr connected but no media player, the Watching tab and the Active streams card work too.

## 1.38.1 (2027-01-02)

- Number badges now show right away, also on tabs you have not opened yet: downloads in the queue, messages from the server, requests and issues in Seerr and missing subtitles in Bazarr.
- Messages from a server have an orange badge, or a red one if there is an error.
- NZBGet and SABnzbd show all warnings instead of only the latest, with the number. NZBGet also has a log and a button to clear it.
- Seerr: open a request straight in Radarr or Sonarr if the title is already there. When you delete a request you can tick a box to remove the movie or series there too, with or without the files.
- The eye on what you have watched is now black on a green background.

## 1.38.0 (2027-01-01)

- See what you have already watched on the Movies and Series tabs. A green eye means completely watched, a grey eye with a number is a series you are working on.
- Hide what you have already watched with the new button above the lists.
- To use this, choose for each media player which user or profile the watched status comes from: Settings > Services and indexers > Media players. If you use more than one, they count together.
- The Silo key also needs the scope catalog:read for this.
- Watching shows the device name of Silo without the version number.

## 1.37.0 (2027-01-01)

- Connect Emby, Jellyfin and Silo as media players, under Settings > Services and indexers > Media players. You can add several servers of the same kind.
- New Watching tab for the dashboard: who is watching, what, on which device and how far along. You also see whether the server has to convert video or audio.
- New Active streams card on Movies and Series. It only appears while someone is watching, and you can hide it in the layout of the tab.
- Open the web version of your media player from the Watching tab.

## 1.36.0 (2026-12-31)

- Lidarr is here, for your music. Connect it under Settings > Services > Add service.
- Browse your artists, albums and tracks, choose what to monitor, search what is missing or pick a release yourself. Add artists and single albums with the plus button.
- Queue, history, manual import, your own filters and the server tab work just like they do for Sonarr and Radarr.
- New Music tab for the dashboard, with what is coming up, downloading and just arrived. Albums also appear in the calendar and on the overview.
- Notifications and links to Couplarr now work for Lidarr too, with an updated Pushover script.

## 1.35.0.1 (2026-12-31)

- About Couplarr now also shows whether you get a notification for a new version. Tap it to change that under Notifications.

## 1.35.0 (2026-12-31)

- Everything about a dashboard tab is now in one place: under Settings > Dashboard and menu > Dashboard, tap the tab for its name, color, icon and cards.
- On Coming up and Watching now, the sliders open the options of that card. You choose per tab whether Watching now moves on automatically.
- The calendar view is set on the Calendar tab.
- Interface is the new place for theme, language, Clear search field and Show what’s new after an update.

## 1.34.0 (2026-12-31)

- Settings now fits on one screen. Each topic is one line that shows its current state and opens its own screen.
- If a service is not reachable, you see it right away at the top of Settings.
- Buttons such as Go to settings open the right part directly.

## 1.33.0 (2026-12-31)

- Settings is shorter: you only see the services you have connected. Find the others under Add service.
- Indexers have their own section, including NZBHydra2.

## 1.32.0.1 (2026-12-31)

- ArrDeck is now called Couplarr, with a new icon.
- Couplarr is a separate app. Restore your backup from ArrDeck and then remove ArrDeck.
- Links now start with couplarr:// instead of arrdeck://. Update your Pushover script or webhook to match.
- Fixed: after restoring a backup or changing the language, cards on the dashboard could show an error.

## 1.31.0 (2026-12-29)

- Couplarr checks for updates when you open it, at most every 6 hours. You can always check yourself.
- The window about a new version now appears only once per version. After that, a dot on the menu shows the way.
- Turning on the notification for new versions no longer starts a check. In the background, Couplarr only checks if nothing has been checked for a day.

## 1.30.0 (2026-12-29)

- Share the IMDb link of a movie or series through your other apps, with the share button next to View on IMDb.
- Share the link to Couplarr on GitHub, with the share button at the bottom of the settings.

## 1.29.0 (2026-12-29)

- Get a notification when there is a new version of Couplarr. Turn it on in Settings > Notifications. Tap the notification to see what is new.
- You can now also check for news from Sonarr, Radarr and Seerr every 2, 4, 6 or 12 hours, which saves battery.

## 1.28.0 (2026-12-29)

- Adding a movie or series uses your last choices. These are now shown below the button: the folder, the profile and what you monitor. Tap Change to adjust them, also for the next time.
- The plus button on a card first asks where the title should go if you have more than one root folder.
- There is a link to Couplarr on GitHub at the bottom of the settings.

## 1.27.0.2 (2026-12-28)

- Clearer example addresses when you add a service or server.

## 1.27.0.1 (2026-12-28)

- Updates are now downloaded through your browser. Couplarr no longer installs apps itself or asks permission for it, which is probably why Google Play Protect flagged the app as harmful.

## 1.27.0 (2026-12-28)

- Update from within the app. Couplarr checks GitHub at most once a day, shows what’s new and only installs when you say so. You can turn this off under Settings > About Couplarr.
- The server agent and the Pushover script are now in English.

## 1.26.0.2 (2026-12-28)

- Fixed: the search field in your library is now always empty when you come back, also if you went to another service or tab in between.

## 1.26.0.1 (2026-12-28)

- Fixed: the search field in your library stayed filled when you came back from searching and adding. The search screen now also starts empty when you open it again.

## 1.26.0 (2026-12-28)

- If you search your Sonarr or Radarr library and the title isn’t there, you can search for it and add it right away.
- If a title doesn’t match the chosen filter, you now see that too.

## 1.25.0 (2026-12-28)

- Couplarr is now available in English. The app follows your phone’s language; under Settings > Appearance you can choose Dutch or English yourself.
- Links to a tab also work with English names, such as couplarr://sonarr/queue.

## 1.24.0.1 (2026-12-27)

- The dashboard is no longer among the icon shortcuts, leaving room for one more service.

## 1.24.0 (2026-12-27)

- Press and hold the Couplarr icon to jump straight to a section. You see what’s in your menu, in the same order.

## 1.23.0 (2026-12-27)

- General links that work with any program: couplarr://torrents, couplarr://usenet and couplarr://search. Links with the name of a program keep working.

## 1.22.0 (2026-12-27)

- An explanation of links to Couplarr under Settings > Links. You see which links exist for your services, and can copy and try them.

## 1.21.0 (2026-12-27)

- Tap a SABnzbd or NZBGet download for all the details. In the history: duration, speed, folder, servers and what happened during repair and unpacking. In the queue: priority, age and all files with their progress.

## 1.20.0 (2026-12-27)

- Filters in the SABnzbd history: All, Failed and Archive. NZBGet has All and Failed.
- The history shows more than the last 60 downloads, with Show more at the bottom.

## 1.19.0.1 (2026-12-27)

- Fixed: an couplarr link you share with Couplarr as text now opens the right screen, instead of the window for adding a download.
- Links to movies and series also work with a TMDB or TVDB number, such as couplarr://radarr?tmdbId=603.

## 1.19.0 (2026-12-26)

- Open links from outside in Couplarr, for example couplarr://radarr?movieId=3, couplarr://sonarr?seriesId=1 or couplarr://seerr?requestId=12. Handy in Pushover or ntfy messages.

## 1.18.0 (2026-12-26)

- The search field in your library is cleared after you open a movie or series you searched for. You can turn this off under Settings > Appearance.
- You can turn off this news after an update under Settings > About Couplarr.

## 1.17.0 (2026-12-26)

- Notifications from Sonarr, Radarr and Seerr, even when Couplarr is closed. You choose what you want to know for each service under Settings > Notifications.
- Tap a notification and Couplarr opens the movie, series or request.

## 1.16.0 (2026-12-26)

- Seerr: approve, decline or retry requests, request movies and series yourself, and answer and close reported issues. Overseerr and Jellyseerr work the same way.
- You can also request a title in Seerr from its info page.

## 1.15.0 (2026-12-26)

- What’s new: all changes per version, at the bottom of Settings.
- After an update you see once what has changed since the version you had.

## 1.14.1 (2026-12-26)

- Indexers automatically get the logo of their own site. An icon or image you choose yourself stays.

## 1.14.0 (2026-12-26)

- Set up several indexers: Newznab, Prowlarr, NZBHydra2, Jackett and Spotweb. Search uses all of them, or only the source you choose.
- Your own icon and color per indexer, or your own image.
- Search results can also be torrents. Those go to your torrent client, started or paused.

## 1.13.0 (2026-12-26)

- Torrents: besides Transmission also qBittorrent, Deluge, uTorrent and rTorrent (directly or through ruTorrent).
- Options per torrent client: maximum download and upload speed.
- Add new torrents paused: as a default under Options, and adjustable per torrent.
- Settings: services are now grouped by type.

## 1.12.0.1 (2026-12-26)

- Fixed: the dashboard still listed movies under Recently downloaded whose file is gone.
- The calendar now recognizes downloaded movies even when Radarr doesn’t report it there.

## 1.12.0 (2026-12-26)

- NZBGet: queue, history, server page, pausing, speed, priority, categories and adding NZBs. If you also have SABnzbd, you choose per NZB where it goes.
- The app now works well without NZBHydra2, Transmission or any of the other services: tabs, buttons and texts adapt.

## 1.11.1.1 (2026-12-26)

- Fixed: Recently downloaded no longer shows titles whose file is gone.
- Fixed: movies sometimes showed a number of episodes, because a movie had been imported more than once. For series an episode now counts once.

## 1.11.1 (2026-12-26)

- Ended series stand out: a red corner on the poster in the library, and a red label in the list and on the series page.

## 1.11.0 (2026-12-25)

- Movie and series page: a Details block with a pencil next to what you can change. Quality profile, tags (new ones too) and folder, for movies also minimum availability, for series also type, new seasons and season folders.
- When you change the folder, the files can move along.
- More information visible: status, genres, language, age rating, collection and when the title was added.

## 1.10.0.1 (2026-12-25)

- Fixed: upcoming movies are shown as posters again, with a floating button to sort by date, title or score.

## 1.10.0 (2026-12-25)

- Sonarr and Radarr library: one button switches between posters and a list with details (year, runtime, score, quality, size, release date). The choice is remembered per app.
- Sort and Filters are now buttons above the library, next to the view button.

## 1.9.0 (2026-12-25)

- Coming up also shows episodes that are already downloaded, with a green check mark (can be turned off).
- Coming up opens a list with date, time and status; several episodes on one day become one row you can expand, in the calendar too.
- Calendar: downloaded titles are no longer faded, but have a label.

## 1.8.0 (2026-12-25)

- Coming up: set how many days ahead, and whether the card disappears when nothing is coming. Separate for movies and series.

## 1.7.0 (2026-12-25)

- Recently downloaded opens a list with posters: search by title and sort by title, date or score.

## 1.6.0 (2026-12-25)

- Coming up card: movies from Radarr that are coming out soon and the next episodes from Sonarr, with the number of days.

## 1.5.0 (2026-12-25)

- Watching now advances by itself (can be turned off).
- Move, show and hide cards on Movies and Series, also through the icon at the top of those tabs.
- Backup and restore of all settings.

## 1.4.0 (2026-12-25)

- A card with the top 10 being watched on Trakt right now, on the Movies and Series tabs. Swipe to browse, add with one tap.
- With a Trakt key you also get the Trakt score for series without MDBList.

## 1.3.0 (2026-12-25)

- Customizable side menu: order, show or hide items (the dashboard too).
- Choose which menu item the app opens with.

## 1.2.0 (2026-12-25)

- Search as you type, movies and series together or separately. If a title is already in Radarr or Sonarr, it is colored and takes you straight to that page.
- Info page for titles you don’t have yet: story, release dates, language, budget, where to watch, trailer and adding.
- Scores in a compact bar; tap it for all sources, links and reviews.

## 1.1.0 (2026-12-25)

- Fixed: posters weren’t loading.
- Side menu with its own tabs and color per service.
- Sonarr and Radarr: queue, history, server tab, manual import and your own filters.
- Clearly visible whether a series, season, episode or movie is monitored; tap to switch.
- Dashboard with the tabs Movies, Series, Calendar and Server; title, icon, color and order can be changed.
- Discover movies and series and add them directly, with scores from IMDb, TMDB, Rotten Tomatoes, Metacritic, Trakt and WeTrakr.
- Calendar as a month, a list or both.
- Choose how IMDb links and web pages open.

## 1.0.0 (2026-12-25)

- First version.
