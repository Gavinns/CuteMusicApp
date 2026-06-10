import { useState, useCallback, useMemo } from 'react';

// ──  Red Tema assets ────────────────────────────────────
import redFrame from '../assets/red/frame.png';
import redFrameNoBg from '../assets/red/frame_no_background.png';
import redPlant from '../assets/red/plant.png';
import redRecordPlayer from '../assets/red/record_player.png';
import redAlbumFrame from '../assets/red/album_frame.png';
import redBackwardsButton from '../assets/red/backwards_button.png';
import redPauseButton from '../assets/red/pause_button.png';
import redPlayButton from '../assets/red/play_button.png';
import redForwardsButton from '../assets/red/forwards_button.png';
import redExitButton from '../assets/red/exit_button.png';
import redMinimizerButton from '../assets/red/minimizer_button.png';
import redWindowButton from '../assets/red/window_button.png';
import redFavicon from '../assets/red/favicon.png';
import redProgressBar from '../assets/red/progress_bar.png';
import redSettings from '../assets/red/settings.png';
import redVolumeButton from '../assets/red/volume_button.png';
import redMuteButton from '../assets/red/mute_button.png';
import redShuffleButton from '../assets/red/shuffle_button.png';
import redRepeatButton from '../assets/red/repeat_button.png';
import redVolumeBarHigh from '../assets/red/volume_bar_high.png';
import redVolumeBarLow from '../assets/red/volume_bar_low.png';

// ── Shared record animations ────────────────────────────
import recordA1 from '../assets/animations/record-red/frame-1.png';
import recordA2 from '../assets/animations/record-red/frame-2.png';
import recordA3 from '../assets/animations/record-red/frame-3.png';
import recordA4 from '../assets/animations/record-red/frame-4.png';
import recordB1 from '../assets/animations/record-blue/frame-1.png';
import recordB2 from '../assets/animations/record-blue/frame-2.png';
import recordB3 from '../assets/animations/record-blue/frame-3.png';
import recordB4 from '../assets/animations/record-blue/frame-4.png';

// ── Red needle animations ──────────────────────────────
import redNeedlePlay1 from '../assets/animations/red/needle-playing/frame-1.png';
import redNeedlePlay2 from '../assets/animations/red/needle-playing/frame-2.png';
import redNeedlePlay3 from '../assets/animations/red/needle-playing/frame-3.png';
import redNeedleChange1 from '../assets/animations/red/needle-change/frame-1.png';
import redNeedleChange2 from '../assets/animations/red/needle-change/frame-2.png';
import redNeedleChange3 from '../assets/animations/red/needle-change/frame-3.png';

// ── Blue needle animations ──────────────────────────────
import blueNeedlePlay1 from '../assets/animations/blue/needle-playing/frame-1.png';
import blueNeedlePlay2 from '../assets/animations/blue/needle-playing/frame-2.png';
import blueNeedlePlay3 from '../assets/animations/blue/needle-playing/frame-3.png';
import blueNeedleChange1 from '../assets/animations/blue/needle-change/frame-1.png';
import blueNeedleChange2 from '../assets/animations/blue/needle-change/frame-2.png';
import blueNeedleChange3 from '../assets/animations/blue/needle-change/frame-3.png';

const SHARED_RECORD_FRAMES = {
  recordFramesA: [recordA1, recordA2, recordA3, recordA4],
  recordFramesB: [recordB1, recordB2, recordB3, recordB4],
};

// ── Blue theme assets ────────────────────────────────────
import blueFrame from '../assets/blue/frame.png';
import blueFrameNoBg from '../assets/blue/frame_no_background.png';
import bluePlant from '../assets/blue/plant.png';
import blueRecordPlayer from '../assets/blue/record_player.png';
import blueAlbumFrame from '../assets/blue/album_frame.png';
import blueBackwardsButton from '../assets/blue/backwards_button.png';
import bluePauseButton from '../assets/blue/pause_button.png';
import bluePlayButton from '../assets/blue/play_button.png';
import blueForwardsButton from '../assets/blue/forwards_button.png';
import blueExitButton from '../assets/blue/exit_button.png';
import blueMinimizerButton from '../assets/blue/minimizer_button.png';
import blueWindowButton from '../assets/blue/window_button.png';
import blueFavicon from '../assets/blue/favicon.png';
import blueProgressBar from '../assets/blue/progress_bar.png';
import blueSettings from '../assets/blue/settings.png';
import blueVolumeButton from '../assets/blue/volume_button.png';
import blueMuteButton from '../assets/blue/mute_button.png';
import blueShuffleButton from '../assets/blue/shuffle_button.png';
import blueRepeatButton from '../assets/blue/repeat_button.png';
import blueVolumeBarHigh from '../assets/blue/volume_bar_high.png';
import blueVolumeBarLow from '../assets/blue/volume_bar_low.png';

const THEME_ASSETS = {
  red: {
    frame: redFrame,
    frameNoBg: redFrameNoBg,
    plant: redPlant,
    recordPlayer: redRecordPlayer,
    albumFrame: redAlbumFrame,
    backwardsButton: redBackwardsButton,
    pauseButton: redPauseButton,
    playButton: redPlayButton,
    forwardsButton: redForwardsButton,
    exitButton: redExitButton,
    minimizerButton: redMinimizerButton,
    windowButton: redWindowButton,
    favicon: redFavicon,
    progressBar: redProgressBar,
    settings: redSettings,
    volumeButton: redVolumeButton,
    muteButton: redMuteButton,
    shuffleButton: redShuffleButton,
    repeatButton: redRepeatButton,
    volumeBarHigh: redVolumeBarHigh,
    volumeBarLow: redVolumeBarLow,
    ...SHARED_RECORD_FRAMES,
    needlePlayFrames: [redNeedlePlay1, redNeedlePlay2, redNeedlePlay3],
    needleChangeFrames: [redNeedleChange1, redNeedleChange2, redNeedleChange3],
  },
  blue: {
    frame: blueFrame,
    frameNoBg: blueFrameNoBg,
    plant: bluePlant,
    recordPlayer: blueRecordPlayer,
    albumFrame: blueAlbumFrame,
    backwardsButton: blueBackwardsButton,
    pauseButton: bluePauseButton,
    playButton: bluePlayButton,
    forwardsButton: blueForwardsButton,
    exitButton: blueExitButton,
    minimizerButton: blueMinimizerButton,
    windowButton: blueWindowButton,
    favicon: blueFavicon,
    progressBar: blueProgressBar,
    settings: blueSettings,
    volumeButton: blueVolumeButton,
    muteButton: blueMuteButton,
    shuffleButton: blueShuffleButton,
    repeatButton: blueRepeatButton,
    volumeBarHigh: blueVolumeBarHigh,
    volumeBarLow: blueVolumeBarLow,
    ...SHARED_RECORD_FRAMES,
    needlePlayFrames: [blueNeedlePlay1, blueNeedlePlay2, blueNeedlePlay3],
    needleChangeFrames: [blueNeedleChange1, blueNeedleChange2, blueNeedleChange3],
  },
};

const STORAGE_KEY = 'cutemusicapp-theme';

function getStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'red' || stored === 'blue') return stored;
  } catch {
    // localStorage unavailable
  }
  return 'red';
}

/**
 * Theme hook — stores preference in localStorage and provides
 * the correct asset set for the active theme.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(getStoredTheme);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'red' ? 'blue' : 'red';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
      window.cutemusicapp?.setTheme(next);
      return next;
    });
  }, []);

  const assets = useMemo(() => THEME_ASSETS[theme], [theme]);

  return { theme, toggleTheme, assets };
}
