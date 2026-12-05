export type CircuitCalibrationId='auxiliary'|'lifeSupport'|'relay';
export type CalibrationPhase='idle'|'observe'|'input'|'success'|'failed';
export type CircuitCalibrationState={circuit:CircuitCalibrationId|null;sequence:string[];input:string[];phase:CalibrationPhase;mistakes:number;};
export const calibrationKeys=['A','B','C'] as const;
const sequences:Record<CircuitCalibrationId,string[]>={auxiliary:['A','C','B','A','B'],lifeSupport:['B','A','C','B','C'],relay:['C','B','A','C','A']};
export const initialCircuitCalibration=():CircuitCalibrationState=>({circuit:null,sequence:[],input:[],phase:'idle',mistakes:0});
export function beginCircuitCalibration(circuit:CircuitCalibrationId):CircuitCalibrationState{return {circuit,sequence:[...sequences[circuit]],input:[],phase:'observe',mistakes:0};}
export function revealCalibrationInput(state:CircuitCalibrationState):CircuitCalibrationState{return state.phase==='observe'?{...state,phase:'input'}:state;}
export function submitCalibrationInput(state:CircuitCalibrationState,key:string):CircuitCalibrationState{
 if(state.phase!=='input'||!calibrationKeys.includes(key as typeof calibrationKeys[number]))return state;
 const index=state.input.length;
 if(state.sequence[index]!==key){const mistakes=state.mistakes+1;return {...state,input:[],mistakes,phase:mistakes>=3?'failed':'observe'};}
 const input=[...state.input,key];
 return {...state,input,phase:input.length===state.sequence.length?'success':'input'};
}
export function retryCircuitCalibration(state:CircuitCalibrationState):CircuitCalibrationState{return state.circuit?beginCircuitCalibration(state.circuit):initialCircuitCalibration();}
export function calibrationProgress(state:CircuitCalibrationState):number{return state.sequence.length?state.input.length/state.sequence.length:0;}
export function calibrationSignal(state:CircuitCalibrationState):string{return state.phase==='observe'?state.sequence.join('  '):state.phase==='input'?state.input.map(()=> '●').join('  '):state.phase==='success'?'BUS STABLE':state.phase==='failed'?'LOCKOUT — RESET REQUIRED':'AWAITING CIRCUIT';}
