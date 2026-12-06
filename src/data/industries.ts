export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  tag: string;
  description: string;
  applications: string[];
  image: string;
  imageAlt: string;
  modelSlot: string;
}

export const industries: IndustryItem[] = [
  {
    id: 'railways',
    index: '01',
    name: 'RAILWAYS',
    tag: 'PRIMARY FOCUS // TRACTION & BOGIE SYSTEMS',
    description:
      'Precision-engineered components supporting railway engineering and infrastructure applications.',
    applications: [
      'Traction Motor Components',
      'Bogie Assembly Components',
      'Railway Components',
    ],
    image: '/images/industry-railways.jpg',
    imageAlt: 'Close-up of precision-machined railway traction motor and bogie metal components in dark studio lighting',
    modelSlot: '/models/railway-component.glb',
  },
  {
    id: 'defence',
    index: '02',
    name: 'DEFENCE',
    tag: 'PRIMARY FOCUS // CRITICAL ASSEMBLIES',
    description:
      'Manufacturing expertise for demanding defence-related engineering applications.',
    applications: [
      'Special Alloy Castings',
      'Precision-Machined Housings',
      'Heavy-Duty Mechanical Assemblies',
    ],
    image: '/images/industry-defence.jpg',
    imageAlt: 'Precision-machined heavy-duty metallic housing assembly in dark graphite lighting',
    modelSlot: '/models/industrial-component.glb',
  },
  {
    id: 'automotive',
    index: '03',
    name: 'AUTOMOTIVE',
    tag: 'CHASSIS & POWERTRAIN CASTINGS',
    description:
      'Engineered casting solutions for automotive component applications.',
    applications: [
      'Automotive Castings',
      'Control Arm Assemblies',
      'Structural Drivetrain Components',
    ],
    image: '/images/industry-automotive.jpg',
    imageAlt: 'Dark studio macro photograph of a precision cast and machined automotive control arm',
    modelSlot: '/models/product-control-arm.glb',
  },
  {
    id: 'industrial-engineering',
    index: '04',
    name: 'INDUSTRIAL ENGINEERING',
    tag: 'TURBINE & MACHINERY INFRASTRUCTURE',
    description:
      'Material and manufacturing expertise for diverse industrial engineering applications.',
    applications: [
      'Thermal and Hydro Turbine Components',
      'Industrial Machinery Components',
      'Special Alloy Castings',
    ],
    image: '/images/industry-industrial.jpg',
    imageAlt: 'Precision industrial turbine housing and heavy mechanical casting in dark facility lighting',
    modelSlot: '/models/industrial-component.glb',
  },
];
