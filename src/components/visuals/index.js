import SpeechPipeline from './SpeechPipeline'
import TextCorrection from './TextCorrection'
import ModelSizeSpeed from './ModelSizeSpeed'
import DocumentLayout from './DocumentLayout'
import RecipeMachine from './RecipeMachine'
import RecipeCardModel from './RecipeCardModel'
import FairTest from './FairTest'
import ZnoScoreboard from './ZnoScoreboard'
import EvidenceVsFingerprint from './EvidenceVsFingerprint'
import CommentSwap from './CommentSwap'
import SilentCategory from './SilentCategory'
import RoomVents from './RoomVents'
import LocalView from './LocalView'
import JetSharpness from './JetSharpness'

export const visuals = {
  'speech-pipeline': SpeechPipeline,
  'text-correction': TextCorrection,
  'model-size-speed': ModelSizeSpeed,
  'document-layout': DocumentLayout,
  'recipe-machine': RecipeMachine,
  'recipe-card-model': RecipeCardModel,
  'fair-test': FairTest,
  'zno-scoreboard': ZnoScoreboard,
  'evidence-vs-fingerprint': EvidenceVsFingerprint,
  'comment-swap': CommentSwap,
  'silent-category': SilentCategory,
  'room-vents': RoomVents,
  'local-view': LocalView,
  'jet-sharpness': JetSharpness,
}

export default visuals
