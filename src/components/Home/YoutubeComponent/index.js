import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  AppState,
  useWindowDimensions,
} from 'react-native';
import YoutubeIframe, { PLAYER_STATES } from 'react-native-youtube-iframe';
import { AuthContext } from '../../../../utils/AuthContext';

const dayKeyOf = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;

const DEFAULT_AR = 16 / 9; // default aspect ratio
const MAX_W = 560; // cap for large tablets
const H_PADDING = 24; // used when self-sizing (no parent width)

const YoutubeComponent = ({
  textColor2,
  style, // optional: if parent sets explicit size, we'll fill it
  aspectRatio = DEFAULT_AR,
  maxWidth = MAX_W,
  horizontalPadding = H_PADDING,
}) => {
  const {
    videoState,
    updateVideoProgress,
    homeData,
    setPercent,
    videoID,
    setVideoID,
    completeTaskOnceToday,
  } = useContext(AuthContext);

  const { width: screenW } = useWindowDimensions();

  // ----- sizing: two modes -----
  // 1) Controlled (parent provides width/height in 'style'): we just fill 100%.
  // 2) Self-sized: compute numeric width/height from screen width & aspect ratio.
  const [measuredParent, setMeasuredParent] = useState({ w: 0, h: 0 });
  const parentGaveSize =
    (style && (style.width || style.height)) ||
    (Array.isArray(style) && style.some((s) => s && (s.width || s.height)));

  const selfWidth = Math.min(screenW - horizontalPadding * 2, maxWidth);
  const selfHeight = Math.round(selfWidth / aspectRatio);

  const numericWidth = parentGaveSize
    ? measuredParent.w || selfWidth
    : selfWidth;

  const numericHeight = parentGaveSize
    ? measuredParent.h ||
      Math.round((measuredParent.w || selfWidth) / aspectRatio)
    : selfHeight;

  // ----- player state -----
  const [description, setDescription] = useState('');
  const [playing, setPlaying] = useState(false);

  const playerRef = useRef(null);
  const pollRef = useRef(null);
  const durationRef = useRef(null);
  const savedSecondsRef = useRef(0);
  const workoutMarkedRef = useRef(false);

  const POLL_MS = 1000;
  const MIN_WRITE_EVERY_MS = 2500;
  const lastWriteAtRef = useRef(0);
  const prevPercentRef = useRef(-1);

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

  // resume for today
  useEffect(() => {
    if (!videoID) return;
    const entry = videoState?.[videoID];
    const isToday = entry?.dayKey === dayKeyOf();

    if (isToday) {
      savedSecondsRef.current = entry?.seconds || 0;
      if (typeof setPercent === 'function') setPercent(entry?.percent || 0);
    } else {
      savedSecondsRef.current = 0;
      if (typeof setPercent === 'function') setPercent(0);
    }
  }, [videoID, videoState, setPercent]);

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
        if (current == null || !durationRef.current || durationRef.current <= 0)
          return;

        const percent = Math.max(
          0,
          Math.min(100, Math.round((current / durationRef.current) * 100))
        );
        savedSecondsRef.current = current;

        const now = Date.now();
        const percentChanged =
          Math.abs(percent - (prevPercentRef.current ?? -1)) >= 1;
        const writeDue =
          now - (lastWriteAtRef.current || 0) >= MIN_WRITE_EVERY_MS;

        if (percentChanged && writeDue) {
          prevPercentRef.current = percent;
          lastWriteAtRef.current = now;

          updateVideoProgress(videoID, { seconds: current, percent });
          if (typeof setPercent === 'function') setPercent(percent);

          if (!workoutMarkedRef.current && percent >= 75) {
            workoutMarkedRef.current = true;
            completeTaskOnceToday && completeTaskOnceToday('workout');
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

  const onReady = useCallback(async () => {
    try {
      const d = await playerRef.current?.getDuration?.();
      if (d) durationRef.current = d;

      const resumeAt = savedSecondsRef.current || 0;
      if (resumeAt > 0 && playerRef.current?.seekTo) {
        await playerRef.current.seekTo(resumeAt, true);
      }

      if (durationRef.current && durationRef.current > 0) {
        const initialPct = Math.round((resumeAt / durationRef.current) * 100);
        prevPercentRef.current = initialPct;
      } else {
        prevPercentRef.current = 0;
      }
      lastWriteAtRef.current = 0;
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
    [
      startPolling,
      stopPolling,
      updateVideoProgress,
      videoID,
      setPercent,
      completeTaskOnceToday,
    ]
  );

  // persist on background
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
    <View
      style={[
        styles.container,
        style, // let parent pass borderRadius/margins/etc.
      ]}
      onLayout={(e) => {
        if (parentGaveSize) {
          const { width: w, height: h } = e.nativeEvent.layout || {};
          setMeasuredParent({ w, h });
        }
      }}
    >
      {videoID ? (
        <View style={styles.playerFrame}>
          <YoutubeIframe
            ref={playerRef}
            width={numericWidth}
            height={numericHeight}
            play={playing}
            videoId={videoID}
            onReady={onReady}
            onChangeState={onStateChanged}
            webViewStyle={styles.webViewClip} // keeps rounded corners on iOS webview
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // If parent doesn't size us, we self-size with numericWidth/height
    alignSelf: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'gray',
    marginTop: 20,
    // no margins here — handle from parent layout
  },
  playerFrame: {
    // wrapper for potential overlays later
  },
  webViewClip: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  message: {
    fontFamily: 'PoppinsHeader',
    fontSize: 13,
    marginTop: 10,
  },
});

export default YoutubeComponent;
