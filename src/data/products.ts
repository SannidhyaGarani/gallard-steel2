export type ProductGeometryVariant =
  | 'boss'
  | 'oil-guard-ring'
  | 'control-arm'
  | 'gear-case'
  | 'rotor-ring'
  | 'magnet-frame'
  | 'suspension-tube'
  | 'stator-frame';

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  applicationArea: string;
  sectorFocus: string;
  description: string;
  modelSlot: string;
  imageSlot?: string;
  geometryVariant: ProductGeometryVariant;
}

export const products: ProductItem[] = [
  {
    id: 'boss',
    code: 'GSL-01',
    name: 'Boss',
    applicationArea: 'Industrial Machinery Components',
    sectorFocus: 'Railway & Industrial Assemblies',
    description:
      'Precision-engineered cylindrical mounting and structural hub component manufactured for load-bearing mechanical alignment.',
    modelSlot: '/models/product-boss.glb',
    geometryVariant: 'boss',
  },
  {
    id: 'oil-guard-ring-segment',
    code: 'GSL-02',
    name: 'Oil Guard Ring Segment',
    applicationArea: 'Traction Motor Components',
    sectorFocus: 'Railway Traction & Rotating Machinery',
    description:
      'Segmented metallic sealing ring engineered to retain lubrication and protect bearing assemblies in rotating equipment.',
    modelSlot: '/models/product-oil-guard-ring.glb',
    geometryVariant: 'oil-guard-ring',
  },
  {
    id: 'control-arm',
    code: 'GSL-03',
    name: 'Control Arm',
    applicationArea: 'Automotive Castings',
    sectorFocus: 'Automotive & Suspension Systems',
    description:
      'High-integrity structural suspension arm engineered for dynamic articulated linkages and chassis load transfer.',
    modelSlot: '/models/product-control-arm.glb',
    geometryVariant: 'control-arm',
  },
  {
    id: 'gear-cases',
    code: 'GSL-04',
    name: 'Gear Cases',
    applicationArea: 'Railway Components',
    sectorFocus: 'Railway Drive & Industrial Gearboxes',
    description:
      'Rigid multi-bore cast housings designed to enclose and align precision gear trains under sustained mechanical load.',
    modelSlot: '/models/product-gear-case.glb',
    geometryVariant: 'gear-case',
  },
  {
    id: 'rotor-ring',
    code: 'GSL-05',
    name: 'Rotor Ring',
    applicationArea: 'Traction Motor Components',
    sectorFocus: 'Traction Motors & Rotating Assemblies',
    description:
      'Concentric annular structural ring engineered for rotational balance and precision assembly integration.',
    modelSlot: '/models/product-rotor-ring.glb',
    geometryVariant: 'rotor-ring',
  },
  {
    id: 'magnet-frame',
    code: 'GSL-06',
    name: 'Magnet Frame',
    applicationArea: 'Traction Motor Components',
    sectorFocus: 'Railway Traction & Electric Machines',
    description:
      'Heavy-walled cylindrical frame housing engineered to support magnetic pole assemblies and stator core structures.',
    modelSlot: '/models/product-magnet-frame.glb',
    geometryVariant: 'magnet-frame',
  },
  {
    id: 'suspension-tube',
    code: 'GSL-07',
    name: 'Suspension Tube',
    applicationArea: 'Bogie Assembly Components',
    sectorFocus: 'Railway Bogie & Heavy Transport',
    description:
      'Tubular precision-machined structural member engineered for bogie suspension assemblies and axle load stability.',
    modelSlot: '/models/product-suspension-tube.glb',
    geometryVariant: 'suspension-tube',
  },
  {
    id: 'stator-frame',
    code: 'GSL-08',
    name: 'Stator Frame',
    applicationArea: 'Thermal and Hydro Turbine Components',
    sectorFocus: 'Railway Traction & Power Engineering',
    description:
      'Ribbed industrial motor and turbine stator frame engineered for structural rigidity, thermal dissipation, and bore concentricity.',
    modelSlot: '/models/product-stator-frame.glb',
    geometryVariant: 'stator-frame',
  },
];
