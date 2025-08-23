import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, AppState } from 'react-native';
import YoutubeIframe, { PLAYER_STATES } from 'react-native-youtube-iframe';
import { AuthContext } from '../../../../utils/AuthContext';

const POLL_MS = 1000; // poll once per second

const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const YoutubeComponent = ({ textColor2 }) => {
  const {
    videoState,
    updateVideoProgress,
    homeData,
    setPercent,
    videoID,
    setVideoID,
    completeTaskOnceToday, // ⬅️ provided by AuthContext per earlier step
  } = useContext(AuthContext);

  const [description, setDescription] = useState('');
  const [playing, setPlaying] = useState(false);

  const playerRef = useRef(null);
  const pollRef = useRef(null);
  const durationRef = useRef(null);
  const savedSecondsRef = useRef(0);   // seconds to resume from
  const workoutMarkedRef = useRef(false); // session guard for “workout” task

  // pull workout & set videoID
  useEffect(() => {
    try {
      const workout = homeData?.suggestedWorkouts?.suggestedWorkouts?.[0];
      if (!workout) return;
      const url = workout.videoUrls?.[0];
      setDescription(workout.description || '');
      if (url) {
        const id = extractVideoId(url);
        if (id) {
          setVideoID(id);
          // reset per-session guard when a different video loads
          workoutMarkedRef.current = false;
        }
      }
    } catch (e) {
      console.log('Video init error', e);
    }
  }, [homeData, setVideoID]);

  const extractVideoId = (url) => {
    try {
      const urlParams = new URL(url).searchParams;
      return urlParams.get('v');
    } catch {
      const m = url && url.match(/youtu\.be\/([\w-]+)/i);
      return m && m[1] ? m[1] : null;
    }
  };

  // When videoID changes, resume ONLY if the saved entry is for TODAY
  useEffect(() => {
    if (!videoID) return;
    const entry = videoState?.[videoID];
    const isToday = entry?.dayKey === dayKeyOf();

    if (isToday) {
      savedSecondsRef.current = entry?.seconds || 0;
      if (typeof setPercent === 'function') setPercent(entry?.percent || 0);
    } else {
      // old or missing data -> start fresh for today
      savedSecondsRef.current = 0;
      if (typeof setPercent === 'function') setPercent(0);
    }
  }, [videoID, videoState, setPercent]);

  // Start/stop polling while playing
  const startPolling = useCallback(() => {
    if (pollRef.current || !playerRef.current || !videoID) return;

    pollRef.current = setInterval(async () => {
      try {
        if (!playerRef.current) return;

        const current = await playerRef.current.getCurrentTime?.();
        if (!durationRef.current) {
          const d = await playerRef.current.getDuration?.();
          if (d && d > 0) durationRef.current = d;
        }

        if (current != null && durationRef.current && durationRef.current > 0) {
          const percent = Math.max(
            0,
            Math.min(100, Math.round((current / durationRef.current) * 100))
          );
          savedSecondsRef.current = current;

          // Persist progress (context stamps today)
          updateVideoProgress(videoID, { seconds: current, percent });
          if (typeof setPercent === 'function') setPercent(percent);

          // ⬇️ Once-per-day workout completion at 75%
          if (!workoutMarkedRef.current && percent >= 75) {
            workoutMarkedRef.current = true;       // session guard
            completeTaskOnceToday && completeTaskOnceToday('workout'); // persisted daily guard in context
          }
        }
      } catch {}
    }, POLL_MS);
  }, [videoID, updateVideoProgress, setPercent, completeTaskOnceToday]);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  useEffect(() => () => stopPolling(), [stopPolling]);

  // Seek to today's saved second (if any) when player is ready
  const onReady = useCallback(async () => {
    try {
      const d = await playerRef.current?.getDuration?.();
      if (d) durationRef.current = d;

      const resumeAt = savedSecondsRef.current || 0;
      if (resumeAt > 0 && playerRef.current?.seekTo) {
        await playerRef.current.seekTo(resumeAt, true);
      }
    } catch {}
  }, []);

  const onStateChanged = useCallback(
    (state) => {
      if (state === PLAYER_STATES.PLAYING || state === 'playing') {
        setPlaying(true);
        startPolling();
      } else if (
        state === PLAYER_STATES.PAUSED ||
        state === PLAYER_STATES.ENDED ||
        state === 'paused' ||
        state === 'ended'
      ) {
        setPlaying(false);

        // If ended, force 100% + mark workout if not already
        if (state === PLAYER_STATES.ENDED || state === 'ended') {
          if (videoID && durationRef.current) {
            updateVideoProgress(videoID, {
              seconds: durationRef.current,
              percent: 100,
            });
            if (typeof setPercent === 'function') setPercent(100);
          }
          if (!workoutMarkedRef.current) {
            workoutMarkedRef.current = true;
            completeTaskOnceToday && completeTaskOnceToday('workout');
          }
        }

        stopPolling();
      }
    },
    [startPolling, stopPolling, updateVideoProgress, videoID, setPercent, completeTaskOnceToday]
  );

  // Persist on background transition
  useEffect(() => {
    const sub = AppState.addEventListener('change', async (status) => {
      if (!videoID) return;
      if (status !== 'active') {
        let pct = 0;
        try {
          const cur = await playerRef.current?.getCurrentTime?.();
          if (cur != null) savedSecondsRef.current = cur;
          if (durationRef.current && durationRef.current > 0) {
            pct = Math.max(
              0,
              Math.min(
                100,
                Math.round(
                  (savedSecondsRef.current / durationRef.current) * 100
                )
              )
            );
          }
        } catch {}
        updateVideoProgress(videoID, {
          seconds: savedSecondsRef.current || 0,
          percent: pct,
        });
      }
    });
    return () => sub.remove();
  }, [videoID, updateVideoProgress]);

  return (
    <View>
      <View style={styles.youtubeBackground}>
        {videoID ? (
          <YoutubeIframe
            ref={playerRef}
            width="100%"
            height="100%"
            play={playing}
            videoId={videoID}
            onReady={onReady}
            onChangeState={onStateChanged}
          />
        ) : null}
      </View>
      <Text style={[styles.message, { color: textColor2 }]}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  youtubeBackground: {
    borderRadius: 12,
    backgroundColor: 'gray',
    height: 200,
    overflow: 'hidden',
    marginTop: 25,
    marginHorizontal: 20,
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    marginTop: 10,
    marginHorizontal: 20,
  },
});

export default YoutubeComponent;
