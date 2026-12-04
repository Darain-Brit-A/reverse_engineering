import CaseModel from './CaseModel';
import CoolerModel from './CoolerModel';
import CpuModel from './CpuModel';
import GpuModel from './GpuModel';
import MemoryModel from './MemoryModel';
import MotherboardModel from './MotherboardModel';
import PsuModel from './PsuModel';
import StorageModel from './StorageModel';

// Which 3D model to draw for each slot.
export const PART_MODELS = {
  processor: CpuModel,
  motherboard: MotherboardModel,
  memory: MemoryModel,
  graphics: GpuModel,
  cooler: CoolerModel,
  power: PsuModel,
  case: CaseModel,
  storage: StorageModel,
};
