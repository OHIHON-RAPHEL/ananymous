import {
  View,
  Text,
  StyleSheet,
  LayoutAnimation,
  AppState,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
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
  } = useContext(AuthContext);
  const [description, setDescription] = useState('');
  const [playing, setPlaying] = useState(false);

  const playerRef = useRef(null);
  const pollRef = useRef(null);
  const durationRef = useRef(null);
  const savedSecondsRef = useRef(0); // seconds to resume from

  // pull workout & set videoID
  useEffect(() => {
    try {
      const workout = homeData?.suggestedWorkouts?.suggestedWorkouts?.[0];
      if (!workout) return;
      const url = workout.videoUrls?.[0];
      setDescription(workout.description || '');
      if (url) {
        const id = extractVideoId(url);
        if (id) setVideoID(id);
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
          // context updater stamps today's dayKey, so TTL is enforced
          updateVideoProgress(videoID, { seconds: current, percent });
          if (typeof setPercent === 'function') setPercent(percent);
        }
      } catch {}
    }, POLL_MS);
  }, [videoID, updateVideoProgress, setPercent]);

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
        if (state === PLAYER_STATES.ENDED || state === 'ended') {
          // lock at 100% on end
          if (videoID && durationRef.current) {
            updateVideoProgress(videoID, {
              seconds: durationRef.current,
              percent: 100,
            });
            if (typeof setPercent === 'function') setPercent(100);
          }
        }
        stopPolling();
      }
    },
    [startPolling, stopPolling, updateVideoProgress, videoID, setPercent]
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

  const currentPercent = videoID ? videoState[videoID]?.percent || 0 : 0;

  return (
    <View>
      <View style={styles.youtubeBackground}>
        {videoID ? (
          <YoutubeIframe
            ref={playerRef}
            width='100%'
            height='100%'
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
    // width: '92.5%',
    overflow: 'hidden',
    marginTop: 25,
    marginHorizontal: 20,
  },
  youtubePreviewBackground: {
    borderRadius: 8,
    backgroundColor: 'black',
    height: 56,
    width: '27.5%',
    overflow: 'hidden',
    marginRight: '6%',
  },
  youtubePreviewIsActive: {
    borderWidth: 2,
    borderColor: '#E8A8FA',
    borderStyle: 'solid',
  },
  youtubePreviewImage: {
    opacity: 0.4,
    width: '100%',
    height: '100%',
  },
  youtubePreviewTitle: {
    fontFamily: 'PoppinsHeader',
    fontSize: 12.6,
    color: 'white',
    position: 'absolute',
    bottom: 3,
    left: 10,
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    marginTop: 10,
    marginHorizontal: 20,
  },
});

export default YoutubeComponent;
