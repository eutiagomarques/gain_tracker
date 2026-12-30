import type { Equipment, ExerciseRef, MuscleGroup } from '@/core/domain/exercise';

type Entry = [id: string, name: string, equipment: Equipment];

/**
 * Initial exercises, written for this app: common names only, with no third-party text or images.
 * Ids are fixed because every device must agree on them when sync arrives. Names can change; an id
 * can never be reused for another exercise.
 *
 * Every exercise is measured in load and repetitions. Timed ones, such as the plank, are out until
 * the app can record time.
 */
const entries: Record<MuscleGroup, Entry[]> = {
  chest: [
    ['barbell-bench-press', 'Supino reto', 'barbell'],
    ['barbell-incline-bench-press', 'Supino inclinado', 'barbell'],
    ['barbell-decline-bench-press', 'Supino declinado', 'barbell'],
    ['dumbbell-bench-press', 'Supino reto com halteres', 'dumbbell'],
    ['dumbbell-incline-bench-press', 'Supino inclinado com halteres', 'dumbbell'],
    ['smith-bench-press', 'Supino reto no Smith', 'smith'],
    ['machine-chest-press', 'Supino na máquina', 'machine'],
    ['dumbbell-fly', 'Crucifixo com halteres', 'dumbbell'],
    ['machine-fly', 'Crucifixo na máquina', 'machine'],
    ['cable-crossover', 'Crossover na polia', 'cable'],
    ['push-up', 'Flexão de braço', 'bodyweight'],
    ['chest-dip', 'Mergulho nas paralelas para peito', 'bodyweight'],
  ],
  back: [
    ['deadlift', 'Levantamento terra', 'barbell'],
    ['pull-up', 'Barra fixa pronada', 'bodyweight'],
    ['chin-up', 'Barra fixa supinada', 'bodyweight'],
    ['lat-pulldown', 'Puxada frontal', 'cable'],
    ['close-grip-lat-pulldown', 'Puxada com triângulo', 'cable'],
    ['straight-arm-pulldown', 'Pulldown com braços estendidos', 'cable'],
    ['barbell-row', 'Remada curvada', 'barbell'],
    ['t-bar-row', 'Remada cavalinho', 'barbell'],
    ['dumbbell-row', 'Remada unilateral com halter', 'dumbbell'],
    ['seated-cable-row', 'Remada baixa', 'cable'],
    ['machine-row', 'Remada na máquina', 'machine'],
    ['back-extension', 'Extensão lombar', 'bodyweight'],
  ],
  shoulders: [
    ['overhead-press', 'Desenvolvimento militar', 'barbell'],
    ['dumbbell-shoulder-press', 'Desenvolvimento com halteres', 'dumbbell'],
    ['arnold-press', 'Desenvolvimento Arnold', 'dumbbell'],
    ['machine-shoulder-press', 'Desenvolvimento na máquina', 'machine'],
    ['dumbbell-lateral-raise', 'Elevação lateral', 'dumbbell'],
    ['cable-lateral-raise', 'Elevação lateral na polia', 'cable'],
    ['dumbbell-front-raise', 'Elevação frontal', 'dumbbell'],
    ['reverse-fly', 'Crucifixo inverso com halteres', 'dumbbell'],
    ['machine-reverse-fly', 'Crucifixo inverso na máquina', 'machine'],
    ['face-pull', 'Face pull', 'cable'],
    ['upright-row', 'Remada alta', 'barbell'],
    ['barbell-shrug', 'Encolhimento com barra', 'barbell'],
    ['dumbbell-shrug', 'Encolhimento com halteres', 'dumbbell'],
  ],
  biceps: [
    ['barbell-curl', 'Rosca direta', 'barbell'],
    ['dumbbell-curl', 'Rosca alternada', 'dumbbell'],
    ['hammer-curl', 'Rosca martelo', 'dumbbell'],
    ['incline-dumbbell-curl', 'Rosca inclinada', 'dumbbell'],
    ['concentration-curl', 'Rosca concentrada', 'dumbbell'],
    ['preacher-curl', 'Rosca Scott', 'barbell'],
    ['cable-curl', 'Rosca na polia', 'cable'],
  ],
  triceps: [
    ['close-grip-bench-press', 'Supino fechado', 'barbell'],
    ['skull-crusher', 'Tríceps testa', 'barbell'],
    ['triceps-pushdown', 'Tríceps na polia', 'cable'],
    ['rope-pushdown', 'Tríceps na corda', 'cable'],
    ['overhead-cable-extension', 'Tríceps francês na polia', 'cable'],
    ['overhead-dumbbell-extension', 'Tríceps francês com halter', 'dumbbell'],
    ['triceps-kickback', 'Tríceps coice', 'dumbbell'],
    ['triceps-dip', 'Mergulho nas paralelas para tríceps', 'bodyweight'],
  ],
  forearms: [
    ['wrist-curl', 'Rosca de punho', 'barbell'],
    ['reverse-wrist-curl', 'Rosca de punho inversa', 'barbell'],
    ['reverse-curl', 'Rosca inversa', 'barbell'],
  ],
  quadriceps: [
    ['back-squat', 'Agachamento livre', 'barbell'],
    ['front-squat', 'Agachamento frontal', 'barbell'],
    ['smith-squat', 'Agachamento no Smith', 'smith'],
    ['hack-squat', 'Agachamento hack', 'machine'],
    ['goblet-squat', 'Agachamento goblet', 'kettlebell'],
    ['leg-press', 'Leg press', 'machine'],
    ['leg-extension', 'Cadeira extensora', 'machine'],
    ['dumbbell-lunge', 'Afundo com halteres', 'dumbbell'],
    ['bulgarian-split-squat', 'Agachamento búlgaro', 'dumbbell'],
    ['step-up', 'Subida no banco', 'dumbbell'],
  ],
  hamstrings: [
    ['romanian-deadlift', 'Levantamento terra romeno', 'barbell'],
    ['dumbbell-romanian-deadlift', 'Levantamento terra romeno com halteres', 'dumbbell'],
    ['stiff-leg-deadlift', 'Stiff', 'barbell'],
    ['good-morning', 'Bom dia', 'barbell'],
    ['lying-leg-curl', 'Mesa flexora', 'machine'],
    ['seated-leg-curl', 'Cadeira flexora', 'machine'],
  ],
  glutes: [
    ['hip-thrust', 'Elevação pélvica', 'barbell'],
    ['glute-bridge', 'Ponte de glúteos', 'bodyweight'],
    ['cable-kickback', 'Glúteo na polia', 'cable'],
    ['machine-hip-abduction', 'Cadeira abdutora', 'machine'],
    ['sumo-deadlift', 'Levantamento terra sumô', 'barbell'],
  ],
  adductors: [['machine-hip-adduction', 'Cadeira adutora', 'machine']],
  calves: [
    ['standing-calf-raise', 'Panturrilha em pé', 'machine'],
    ['seated-calf-raise', 'Panturrilha sentado', 'machine'],
    ['leg-press-calf-raise', 'Panturrilha no leg press', 'machine'],
  ],
  core: [
    ['crunch', 'Abdominal supra', 'bodyweight'],
    ['cable-crunch', 'Abdominal na polia', 'cable'],
    ['hanging-leg-raise', 'Elevação de pernas na barra', 'bodyweight'],
    ['russian-twist', 'Rotação russa', 'bodyweight'],
    ['ab-wheel', 'Abdominal com roda', 'other'],
  ],
  fullBody: [
    ['power-clean', 'Power clean', 'barbell'],
    ['thruster', 'Thruster', 'barbell'],
    ['kettlebell-swing', 'Swing com kettlebell', 'kettlebell'],
    ['burpee', 'Burpee', 'bodyweight'],
  ],
};

// Object.entries widens the keys to string; the record above is closed over MuscleGroup.
// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- see above
const groups = Object.entries(entries) as [MuscleGroup, Entry[]][];

export const catalog: ExerciseRef[] = groups.flatMap(([muscleGroup, group]) =>
  group.map(([id, name, equipment]) => ({ id, name, muscleGroup, equipment })),
);
