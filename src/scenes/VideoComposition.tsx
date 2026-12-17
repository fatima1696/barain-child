import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { COPY, Lang } from '../i18n';
import { MotherRig, ChildRig, BabyRig } from '../components/Characters';
import { LivingRoomSVG, SplitStudyStageSVG, GoldenParkSVG } from '../components/Environments';
import { AnatomyLens, EmotionalWavesSVG } from '../components/Anatomy';
import { CleanBadge, DualECGCard, HalfRepairGrid, FourMonthChart, ShareFollowCard } from '../components/DataWidgets';
import { CaptionsBand, PhraseItem } from '../components/Captions';

export interface SceneItem {
  id: number;
  startFrame: number;
  endFrame: number;
}
export interface VideoData {
  language: Lang;
  fps: number;
  duration: number;
  durationInFrames: number;
  phrases: PhraseItem[];
  scenes: SceneItem[];
}

export const VideoComposition: React.FC<{ data: VideoData }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const lang = data.language;
  const L = COPY[lang];

  const scenes = data.scenes;
  let seg = scenes[scenes.length - 1];
  for (let i = 0; i < scenes.length; i++) {
    if (frame >= scenes[i].startFrame && frame < scenes[i].endFrame) {
      seg = scenes[i];
      break;
    }
  }
  const localFrame = Math.max(0, frame - seg.startFrame);
  const segLen = Math.max(1, seg.endFrame - seg.startFrame);
  const u = Math.min(1, Math.max(0, localFrame / segLen));
  const lensPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });

  const renderStage = () => {
    switch (seg.id) {
      case 0: {
        // Wide grounded living room: Mother stressed standing + Toddler upset standing, emotional wave radiating
        const zoom = interpolate(u, [0, 1], [1.02, 1.14]);
        const panX = interpolate(u, [0, 1], [-16, 16]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom}) translateX(${panX}px)` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={315} y={1620} scale={1.18} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={770} y={1620} scale={1.22} pose="standing" mood="upset" frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={420} y0={1030} x1={670} y1={1220} stressed={true} frame={frame} />
          </div>
        );
      }

      case 1: {
        // Medium push-in on Child sitting with blocks absorbing stress before actions
        const zoom = interpolate(u, [0, 1], [1.14, 1.32]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom}) translate(-80px, -60px)` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={245} y={1640} scale={1.22} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={720} y={1640} scale={1.32} pose="sitting" mood="upset" frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={365} y0={1040} x1={630} y1={1310} stressed={true} frame={frame} />
          </div>
        );
      }

      case 2: // Dark studio anatomical cutaway: young child cannot calm own brain yet
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #261e19 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="brain_child.png" cx={540} cy={920} radius={320} ringColor="#f59e0b" glowColor="rgba(245,158,11,0.28)" scale={lensPop} frame={frame} />
          </AbsoluteFill>
        );

      case 3: // Prefrontal cortex still growing (takes years)
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #261e19 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="brain_child.png" cx={540} cy={880} radius={335} ringColor="#f6c453" glowColor="rgba(246,196,83,0.34)" pulse={0.04} frame={frame} />
            <CleanBadge text={L.developingFront} sub={L.yearsToGrow} accent="#f6c453" top={1390} />
          </AbsoluteFill>
        );

      case 4: {
        // Mother kneels down to child's eye level! Full-body grounded kneeling pose + calm sky-blue wave
        const reach = interpolate(u, [0, 0.7], [0, 0.85], { extrapolateRight: 'clamp' });
        const zoom = interpolate(u, [0, 1], [1.04, 1.16]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={365} y={1610} scale={1.2} pose="kneeling" mood="calm" armReach={reach} frame={frame} />
              <ChildRig x={755} y={1610} scale={1.24} pose="standing" mood={u > 0.55 ? 'calm' : 'upset'} frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={470} y0={1200} x1={670} y1={1250} stressed={false} frame={frame} />
            <CleanBadge text={L.adultCalm} accent="#56bce4" top={1740} />
          </div>
        );
      }

      case 5: {
        // Tighter serene shot: doesn't take a single spoken word
        const zoom = interpolate(u, [0, 1], [1.18, 1.30]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom}) translateY(-40px)` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={385} y={1620} scale={1.22} pose="kneeling" mood="calm" armReach={0.9} frame={frame} />
              <ChildRig x={735} y={1620} scale={1.26} pose="standing" mood="calm" frame={frame} />
            </svg>
          </div>
        );
      }

      case 6: {
        // Split study room: Mother under stress in left room!
        const panX = interpolate(u, [0, 1], [0, -120]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${panX}px)` }}>
            <SplitStudyStageSVG />
            <svg width="2160" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
              <MotherRig x={540} y={1610} scale={1.16} pose="standing" mood="stressed" frame={frame} />
              <BabyRig x={1620} y={1600} scale={1.35} mood="calm" frame={frame} />
            </svg>
            <CleanBadge text={L.stressRoom} accent="#ef624e" top={520} />
          </div>
        );
      }

      case 7: {
        // CONTINUOUS HORIZONTAL CAMERA PAN past the dividing wall into the separate nursery!
        const panX = interpolate(u, [0, 1], [-120, -1080]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${panX}px)` }}>
            <SplitStudyStageSVG />
            <svg width="2160" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}>
              <MotherRig x={540} y={1610} scale={1.16} pose="standing" mood="stressed" frame={frame} />
              <BabyRig x={1620} y={1600} scale={1.35} mood="calm" frame={frame} />
            </svg>
            <div style={{ position: 'absolute', left: 1080, top: 0, width: 1080, height: 1920 }}>
              <CleanBadge text={L.babyRoom} accent="#56bce4" top={520} />
            </div>
          </div>
        );
      }

      case 8: // Reunited! Baby's body physically mirrors the exact stress (Dual ECG locking together)
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 42%, #2b221e 0%, #14110f 100%)' }}>
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={340} y={1290} scale={0.96} pose="kneeling" mood="stressed" frame={frame} />
              <BabyRig x={745} y={1290} scale={1.35} mood={u > 0.35 ? 'stressed' : 'calm'} frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={430} y0={960} x1={655} y1={1090} stressed={true} frame={frame} />
            <DualECGCard frame={frame} syncProgress={u} momLabel={L.momPulse} babyLabel={L.babyPulse} />
            <CleanBadge text={L.reunited} accent="#ef624e" top={510} />
          </AbsoluteFill>
        );

      case 9: {
        // Hard moment hits — full living room, subtle impact vibration
        const vibeX = Math.sin(time * 48) * (u < 0.35 ? 3.5 : 0);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${vibeX}px) scale(1.06)` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={315} y={1620} scale={1.18} pose="standing" mood="stressed" frame={frame} />
              <ChildRig x={770} y={1620} scale={1.22} pose="standing" mood="upset" frame={frame} />
            </svg>
          </div>
        );
      }

      case 10: // Reading signals coming from your body — anatomical heart lens cutaway
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #281c1a 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="heart_anatomy.png" cx={540} cy={880} radius={290} ringColor="#ef624e" glowColor="rgba(239,98,78,0.34)" scale={lensPop} pulse={0.07} frame={frame} />
            <CleanBadge text={L.bodySignals} accent="#f6c453" top={1380} />
          </AbsoluteFill>
        );

      case 11: // Live calming blueprint: Adult brain -> Child brain side-by-side in dark studio
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #1d2530 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="brain_adult.png" cx={290} cy={920} radius={210} ringColor="#56bce4" glowColor="rgba(86,188,228,0.32)" scale={lensPop} frame={frame} />
            <AnatomyLens asset="brain_child.png" cx={790} cy={920} radius={210} ringColor="#f6c453" glowColor="rgba(246,196,83,0.32)" scale={lensPop} frame={frame} />
            <EmotionalWavesSVG x0={465} y0={920} x1={615} y1={920} stressed={false} frame={frame} />
            <CleanBadge text={L.blueprint} accent="#56bce4" top={1360} />
          </AbsoluteFill>
        );

      case 12: // Repeat enough times -> becomes their own self-calming skill
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, #1a2923 0%, #120f0d 100%)' }}>
            <AnatomyLens asset="brain_adult.png" cx={540} cy={880} radius={310} ringColor="#34d399" glowColor="rgba(52,211,153,0.32)" scale={lensPop} frame={frame} />
            <CleanBadge text={L.selfSkill} accent="#34d399" top={1380} />
          </AbsoluteFill>
        );

      case 13: {
        // You don't have to get it right every time — kneeling warm living room
        const zoom = interpolate(u, [0, 1], [1.04, 1.15]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={365} y={1610} scale={1.18} pose="kneeling" mood={u < 0.4 ? 'stressed' : 'calm'} armReach={0.5} frame={frame} />
              <ChildRig x={755} y={1610} scale={1.22} pose="standing" mood="calm" frame={frame} />
            </svg>
            <CleanBadge text={L.notPerfect} accent="#f6c453" top={1740} />
          </div>
        );
      }

      case 14: {
        // Researchers observed mothers with 3-year-olds
        const zoom = interpolate(u, [0, 1], [1.06, 1.18]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={355} y={1610} scale={1.18} pose="kneeling" mood="calm" armReach={0.75} frame={frame} />
              <ChildRig x={745} y={1610} scale={1.22} pose="sitting" mood="calm" frame={frame} />
            </svg>
          </div>
        );
      }

      case 15: // Only recovered smoothly after ~50% of tough moments (HalfRepairGrid)
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, #241d18 0%, #120f0d 100%)' }}>
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={360} y={1140} scale={0.9} pose="kneeling" mood="calm" armReach={0.6} frame={frame} />
              <ChildRig x={730} y={1140} scale={0.95} pose="standing" mood="calm" frame={frame} />
            </svg>
            <HalfRepairGrid localFrame={localFrame} title={L.halfRepair} sub={L.notPerfect} />
          </AbsoluteFill>
        );

      case 16: {
        // Kids whose mothers repaired & steadied more often
        const zoom = interpolate(u, [0, 1], [1.04, 1.18]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <LivingRoomSVG frame={frame} />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={375} y={1610} scale={1.2} pose="kneeling" mood="calm" armReach={0.92} frame={frame} />
              <ChildRig x={735} y={1610} scale={1.24} pose="standing" mood="calm" frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={475} y0={1200} x1={660} y1={1250} stressed={false} frame={frame} />
          </div>
        );
      }

      case 17: // Handled emotions noticeably better 4 months later (Chart)
        return (
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 38%, #1c2621 0%, #120f0d 100%)' }}>
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <ChildRig x={540} y={1160} scale={1.08} pose="standing" mood="calm" frame={frame} />
            </svg>
            <FourMonthChart progress={u * 1.25} title={L.monthsLater} sub={L.betterEmotion} />
          </AbsoluteFill>
        );

      case 18: {
        // Year after year — Golden Park sunset, borrowed calm -> own calm
        const zoom = interpolate(u, [0, 1], [1.04, 1.16]);
        return (
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
            <GoldenParkSVG />
            <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
              <MotherRig x={345} y={1640} scale={1.16} pose="standing" mood="calm" armReach={0.4} frame={frame} />
              <ChildRig x={755} y={1640} scale={1.24} pose="standing" mood="calm" frame={frame} />
            </svg>
            <EmotionalWavesSVG x0={440} y0={1100} x1={665} y1={1240} stressed={false} frame={frame} />
            <CleanBadge text={L.borrowedToOwn} accent="#f6c453" top={1750} />
          </div>
        );
      }

      case 19:
      default: {
        // Send to a parent doing their best + Follow outro
        const zoom = interpolate(u, [0, 1], [1.04, 1.12]);
        return (
          <div style={{ position: 'absolute', inset: 0 }}>
            <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
              <GoldenParkSVG />
              <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
                <MotherRig x={360} y={1310} scale={0.94} pose="standing" mood="calm" frame={frame} />
                <ChildRig x={735} y={1310} scale={1.0} pose="standing" mood="calm" frame={frame} />
              </svg>
            </div>
            <ShareFollowCard u={u} title={L.shareTitle} handle={L.shareHandle} sendBtn={L.sendBtn} followBtn={L.followBtn} />
          </div>
        );
      }
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#14110f', overflow: 'hidden' }}>
      {renderStage()}
      <CaptionsBand time={time} phrases={data.phrases} lang={lang} />
      {/* Subtle top progress hairline */}
      <div style={{ position: 'absolute', top: 56, left: 72, width: 936, height: 5, background: 'rgba(255,255,255,0.16)', borderRadius: 3 }}>
        <div style={{ width: `${Math.min(100, (frame / Math.max(1, data.durationInFrames)) * 100)}%`, height: '100%', background: '#f6c453', borderRadius: 3 }} />
      </div>
      <Audio src={staticFile(`audio_master_${lang}.mp3`)} />
    </AbsoluteFill>
  );
};
