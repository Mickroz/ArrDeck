#!/bin/sh
# Pushover message from Radarr, Sonarr or Lidarr, with a link that opens the movie, series or album in Couplarr.
# Radarr/Sonarr/Lidarr: Settings > Connect > + > Custom Script, and select this file.

TOKEN="your-pushover-app-token"
USER_KEY="your-pushover-user-key"

if [ -n "$radarr_eventtype" ]; then
  app="radarr"; name="Radarr"; event="$radarr_eventtype"; upgrade="$radarr_isupgrade"
  id="$radarr_movie_id"; param="movieId"; title="$radarr_movie_title"; ep=""
  quality="${radarr_moviefile_quality:-$radarr_release_quality}"
elif [ -n "$sonarr_eventtype" ]; then
  app="sonarr"; name="Sonarr"; event="$sonarr_eventtype"; upgrade="$sonarr_isupgrade"
  id="$sonarr_series_id"; param="seriesId"; title="$sonarr_series_title"
  quality="${sonarr_episodefile_quality:-$sonarr_release_quality}"
  season="${sonarr_episodefile_seasonnumber:-$sonarr_release_seasonnumber}"
  numbers="${sonarr_episodefile_episodenumbers:-$sonarr_release_episodenumbers}"
  ep=""; [ -n "$season" ] && ep="Season $season, episode $numbers: "
elif [ -n "$lidarr_eventtype" ]; then
  app="lidarr"; name="Lidarr"; event="$lidarr_eventtype"; upgrade=""
  id="$lidarr_artist_id"; param="artistId"; title="$lidarr_artist_name"; quality="$lidarr_release_quality"
  [ -n "$lidarr_album_id" ] && id="$lidarr_album_id" && param="albumId"
  album="${lidarr_album_title:-$(printf '%s' "$lidarr_release_albumtitles" | sed 's/|/, /g')}"
  ep=""; [ -n "$album" ] && ep="$album: "
else
  echo "This script is started by Radarr, Sonarr or Lidarr." >&2; exit 1
fi

in=""; [ -n "$quality" ] && in=" in $quality"
case "$event" in
  Test) title="Test from $name"; text="It works. Tap the link to open $name in Couplarr." ;;
  Grab) text="${ep}found${in}, downloading" ;;
  AlbumDownload) if [ -n "$lidarr_deletedpaths" ]; then text="${ep}replaced by a better version"; else text="${ep}downloaded"; fi ;;
  Download) if [ "$upgrade" = "True" ]; then text="${ep}replaced by a better version${in}"; else text="${ep}downloaded${in}"; fi ;;
  ManualInteractionRequired) text="The download needs your help" ;;
  *) exit 0 ;; # other events: no message
esac

link="couplarr://$app"; [ -n "$id" ] && link="$link?$param=$id"

# -f: with a wrong key, the test button in Radarr, Sonarr or Lidarr reports an error
curl -fsS --max-time 20 https://api.pushover.net/1/messages.json \
  --data-urlencode "token=$TOKEN" --data-urlencode "user=$USER_KEY" \
  --data-urlencode "title=$title" --data-urlencode "message=$text" \
  --data-urlencode "url=$link" --data-urlencode "url_title=Open in Couplarr" > /dev/null
