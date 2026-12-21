import { Composition } from 'remotion';
import { Aftermovie, TOTAL_FRAMES, FPS, defaultProps } from './Aftermovie';

export const Root = () => (
  <>
    <Composition id="Vertical" component={Aftermovie} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} defaultProps={defaultProps} />
    <Composition id="Wide" component={Aftermovie} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={defaultProps} />
  </>
);
