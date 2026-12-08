import heroCraneImg from '../assets/images/hero_architectural_crane_1795363939977.jpg';
import verticalCraneImg from '../assets/images/editorial_vertical_crane_1795363939103.jpg';
import equipment3DImg from '../assets/images/equipment_isometric_crane_1795363939139.jpg';
import industrialMachineryImg from '../assets/images/service_industrial_machinery_1795363940801.jpg';
import infrastructureBridgeImg from '../assets/images/service_infrastructure_bridge_1795363944127.jpg';
import structuralSteelImg from '../assets/images/service_structural_steel_1795363941079.jpg';
import warehouseLogisticsImg from '../assets/images/service_warehouse_logistics_1795363940440.jpg';
import equipmentRelocationImg from '../assets/images/service_equipment_relocation_1795363939510.jpg';

export const IMAGES = {
  heroCrane: heroCraneImg,
  verticalCrane: verticalCraneImg,
  equipment3D: equipment3DImg,
  industrialMachinery: industrialMachineryImg,
  infrastructureBridge: infrastructureBridgeImg,
  structuralSteel: structuralSteelImg,
  warehouseLogistics: warehouseLogisticsImg,
  equipmentRelocation: equipmentRelocationImg,
} as const;

export const COMPANY = {
  name: 'Kestrel Lifting',
  descriptor: 'Crane Rental · Heavy Lifting · Engineered Movement',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  whatsappHref: 'https://wa.me/18005550194?text=Hello%20Kestrel%20Lifting%2C%20I%20would%20like%20to%20discuss%20a%20crane%20rental%20requirement.',
  email: 'enquiries@kestrellifting.com',
  emailHref: 'mailto:enquiries@kestrellifting.com',
  addressLine1: 'Industrial Operations Yard — West Corridor',
  addressLine2: 'Suite 400, Harbour Industrial District',
  hours: 'Monday – Saturday · Project Coordination Desk',
  mapUrl: 'https://maps.google.com/?q=Industrial+District+Harbour',
} as const;

export type ServiceIconKey =
  | 'construction'
  | 'machinery'
  | 'loading'
  | 'structural'
  | 'relocation'
  | 'infrastructure'
  | 'warehouse'
  | 'positioning';

export type VisualTreatment =
  | 'architectural-split'
  | 'blueprint-frame'
  | 'diagonal-crop'
  | 'monolith-offset'
  | 'elevation-band'
  | 'panoramic-horizon'
  | 'grid-inset'
  | 'precision-axis';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  introduction: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
  treatment: VisualTreatment;
  diagramLabel: string;
  applications: string[];
  workflow: { step: string; title: string; detail: string }[];
  considerations: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction-materials',
    number: '01',
    slug: 'lifting-heavy-construction-materials',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Construction Materials',
    summary:
      'Crane rental solutions for lifting and positioning heavy construction materials at building sites and major construction projects.',
    introduction:
      'Multi-storey builds and commercial developments depend on steady vertical movement of precast elements, rebar bundles, curtain-wall units, and site plant. We match crane configuration and operating radius to site access, floor height, and lift sequencing.',
    image: IMAGES.verticalCrane,
    imageAlt: 'Crane lifting heavy construction materials beside a contemporary architectural concrete building',
    icon: 'construction',
    treatment: 'architectural-split',
    diagramLabel: 'Vertical Hoist Geometry · Building Envelope',
    applications: [
      'Hoisting precast concrete panels, architectural facade elements, and roof trusses',
      'Transferring bundled reinforcement steel, timber packs, and formwork systems to upper decks',
      'Positioning rooftop HVAC chillers, cooling towers, and mechanical plant modules',
      'Supporting multi-phase commercial, residential, and mixed-use construction sites',
    ],
    workflow: [
      { step: '01', title: 'Material & Elevation Review', detail: 'Assess component dimensions, approximate weights, and target landing floors.' },
      { step: '02', title: 'Site Access & Standing Zone', detail: 'Evaluate perimeter clearance, crane setup footprint, and overhead obstructions.' },
      { step: '03', title: 'Crane Selection & Scheduling', detail: 'Coordinate the appropriate crane arrangement around concrete pours and trade deliveries.' },
      { step: '04', title: 'Execution & Material Placement', detail: 'Carry out planned hoisting cycles in alignment with site supervision.' },
    ],
    considerations: [
      'Ground bearing conditions and clear space for crane stabilizer deployment',
      'Delivery vehicle staging relative to crane pick radius',
      'Proximity to adjacent structures, utilities, and pedestrian boundaries',
      'Sequencing lifts to reduce double-handling across active trades',
    ],
    faqs: [
      {
        question: 'Can crane rental be arranged for both single-day deliveries and multi-week construction phases?',
        answer: 'Yes. We discuss project schedules directly so crane support aligns with single material deliveries, scheduled lift windows, or ongoing structural phases.',
      },
      {
        question: 'What details help plan a construction material lift?',
        answer: 'Sharing the approximate load weight, lift height, horizontal reach from the crane standing position, and site location allows our team to review suitable options.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'loading-and-unloading-equipment', 'supporting-infrastructure-projects'],
  },
  {
    id: 'industrial-machinery',
    number: '02',
    slug: 'moving-industrial-machinery',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery',
    summary:
      'Support for moving heavy industrial machinery and equipment within factories, production facilities and industrial environments.',
    introduction:
      'Manufacturing lines, hydraulic presses, CNC centres, and industrial turbines require deliberate handling around tight facility footprints. We provide crane rental support planned around overhead clearances, floor loading, and production schedules.',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Industrial crane hoisting and moving heavy stainless steel manufacturing machinery inside a modern facility',
    icon: 'machinery',
    treatment: 'blueprint-frame',
    diagramLabel: 'Centre-of-Gravity Balance · Facility Bay',
    applications: [
      'Moving heavy presses, injection moulding machines, and metalworking equipment',
      'Handling industrial compressors, boilers, heat exchangers, and processing skids',
      'Supporting factory line reorganisations and plant expansion projects',
      'Coordinating lifts during planned facility maintenance windows',
    ],
    workflow: [
      { step: '01', title: 'Machinery Specification Brief', detail: 'Review machine footprint, lifting points, and manufacturer handling guidance.' },
      { step: '02', title: 'Facility Envelope Check', detail: 'Evaluate bay entry heights, overhead pipework, and internal travel paths.' },
      { step: '03', title: 'Rigging & Lifting Plan', detail: 'Align spreader arrangements and crane positioning with site requirements.' },
      { step: '04', title: 'Controlled Movement', detail: 'Move equipment steadily between staging bays and designated floor zones.' },
    ],
    considerations: [
      'Overhead clearance beneath roof trusses, lighting, and utility runs',
      'Floor slab load distribution and protective ground matting where required',
      'Access door widths and turning radii for crane positioning',
      'Coordination with plant engineering teams during operational shutdowns',
    ],
    faqs: [
      {
        question: 'Can you assist when machinery needs to be moved inside or adjacent to an operating factory?',
        answer: 'Yes. We coordinate access windows, crane placement, and staging paths with your facility management team to keep disruption minimal.',
      },
      {
        question: 'Do we need to provide machine manufacturer drawings?',
        answer: 'Manufacturer data sheets or lifting-point diagrams are helpful whenever available, as they clarify weight distribution and attachment points.',
      },
    ],
    relatedSlugs: ['machinery-installation-and-positioning', 'relocating-heavy-equipment', 'handling-materials-at-factories-and-warehouses'],
  },
  {
    id: 'loading-unloading',
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading',
    summary:
      'Equipment handling support for loading and unloading heavy materials, machinery and industrial components.',
    introduction:
      'When heavy cargo arrives on flatbed trailers or leaves a fabrication yard for site delivery, smooth transfer between transport and ground keeps logistics on schedule. Our crane rental support handles single heavy crates through multi-trailer deliveries.',
    image: IMAGES.warehouseLogistics,
    imageAlt: 'Mobile crane unloading heavy crated industrial equipment from a flatbed trailer outside a concrete facility',
    icon: 'loading',
    treatment: 'diagonal-crop',
    diagramLabel: 'Trailer-to-Pad Transfer Arc · Yard Staging',
    applications: [
      'Unloading crated industrial machinery and generators from low-loader trailers',
      'Loading fabricated steelwork, tanks, and heavy assemblies for outbound dispatch',
      'Handling containerised equipment, switchgear units, and site cabins',
      'Coordinating dockside, yard, and construction-gate offload windows',
    ],
    workflow: [
      { step: '01', title: 'Delivery & Load Overview', detail: 'Confirm crate dimensions, pick weights, and transport vehicle type.' },
      { step: '02', title: 'Yard Staging Alignment', detail: 'Plan crane setup alongside the trailer lane for direct, efficient swing paths.' },
      { step: '03', title: 'Scheduled Arrival Coordination', detail: 'Align crane arrival with transport ETA to avoid standby delays.' },
      { step: '04', title: 'Transfer & Set-Down', detail: 'Lift and place cargo cleanly onto designated pads, skates, or storage bays.' },
    ],
    considerations: [
      'Sufficient width for parallel crane and flatbed trailer positioning',
      'Verified crating integrity and accessible lifting lugs or sling points',
      'Level ground surface across both crane setup and laydown area',
      'Clear scheduling between haulage provider and site receiver',
    ],
    faqs: [
      {
        question: 'Can we book crane support specifically for an incoming flatbed machinery delivery?',
        answer: 'Yes. Many enquiries involve scheduled offload windows where a crane meets an incoming transport vehicle to transfer machinery directly to site.',
      },
      {
        question: 'How far in advance should loading or unloading support be discussed?',
        answer: 'Reaching out as soon as your transport dates and approximate load weights are known helps secure the right equipment and site planning time.',
      },
    ],
    relatedSlugs: ['handling-materials-at-factories-and-warehouses', 'moving-industrial-machinery', 'relocating-heavy-equipment'],
  },
  {
    id: 'structural-components',
    number: '04',
    slug: 'installing-structural-components',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Components',
    summary:
      'Crane rental support for positioning and installing structural components during construction and engineering projects.',
    introduction:
      'Erecting steel portal frames, long-span roof trusses, staircases, and architectural cantilevers requires steady hook control while ironworkers align and bolt each member into place. We provide responsive crane rental built for structural erection sequences.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane positioning a fabricated steel structural truss into a multi-level building steel framework',
    icon: 'structural',
    treatment: 'monolith-offset',
    diagramLabel: 'Angular Boom Positioning · Frame Alignment',
    applications: [
      'Hoisting and holding structural steel columns, rafters, and lattice roof trusses',
      'Positioning precast concrete beams, stair flights, and lift-shaft cores',
      'Installing architectural canopies, glazing frames, and facade steelwork',
      'Supporting civil engineering contractors on industrial and commercial frames',
    ],
    workflow: [
      { step: '01', title: 'Erection Sequence Alignment', detail: 'Review structural piece weights, longest reach points, and grid sequence.' },
      { step: '02', title: 'Setup Footprint Planning', detail: 'Determine crane standing locations inside or outside the structural grid.' },
      { step: '03', title: 'Rigging & Pick Coordination', detail: 'Align lifting points with fabrication drawings and installation crew signals.' },
      { step: '04', title: 'Positioned Hold & Release', detail: 'Maintain steady positioning until structural fixings are secured by site crews.' },
    ],
    considerations: [
      'Progressive crane movement as structural bays close in',
      'Wind exposure when hoisting wide-surface trusses or facade panels',
      'Laydown area proximity to keep swing cycles concise',
      'Clear communication protocol between crane operator and steel erection team',
    ],
    faqs: [
      {
        question: 'Do you support phased steel erection over multiple days?',
        answer: 'Yes. We coordinate crane rental schedules to match steel fabrication deliveries and erection crew milestones.',
      },
      {
        question: 'Can you advise on crane positioning relative to our structural grid?',
        answer: 'During project discussions we review your site layout, reach requirements, and component weights to help determine practical setup locations.',
      },
    ],
    relatedSlugs: ['lifting-heavy-construction-materials', 'supporting-infrastructure-projects', 'loading-and-unloading-equipment'],
  },
  {
    id: 'relocating-heavy-equipment',
    number: '05',
    slug: 'relocating-heavy-equipment',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Equipment Relocation',
    summary:
      'Professional lifting support for relocating heavy equipment between designated operational areas and project locations.',
    introduction:
      'Relocating generators, transformers, silos, or process plant between zones or across separate facilities demands clear coordination at both pick-up and destination sites. We deliver lifting support tailored to industrial asset moves.',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Mobile crane rigging and lifting a large industrial generator unit during heavy plant equipment relocation',
    icon: 'relocation',
    treatment: 'elevation-band',
    diagramLabel: 'Dual-Site Pick & Set-Down · Asset Transfer',
    applications: [
      'Relocating backup power generators, transformers, and electrical substations',
      'Moving heavy industrial tanks, silos, and modular plant skids',
      'Transferring manufacturing lines during facility consolidation or expansion',
      'Repositioning heavy yard assets across multi-building industrial complexes',
    ],
    workflow: [
      { step: '01', title: 'Asset & Route Assessment', detail: 'Identify equipment dimensions, weight, pick point, and final destination.' },
      { step: '02', title: 'Origin & Destination Review', detail: 'Verify site access and crane standing space at both ends of the move.' },
      { step: '03', title: 'Lift & Transport Coordination', detail: 'Align crane schedules with heavy haulage or internal transfer crews.' },
      { step: '04', title: 'Re-Positioning at Destination', detail: 'Lift and place the relocated unit onto its prepared new foundation.' },
    ],
    considerations: [
      'Disconnection and preparation of utilities prior to lifting',
      'Clear haul route and turning space between origin and destination pads',
      'Foundation readiness and anchor-bolt alignment at the new location',
      'Synchronising crane times across both pick-up and drop-off points',
    ],
    faqs: [
      {
        question: 'Can you provide crane support at both the origin and destination sites?',
        answer: 'Yes. Depending on distance and scheduling, we can coordinate lifting support at both locations so the relocation proceeds smoothly.',
      },
      {
        question: 'What kind of heavy equipment can be relocated?',
        answer: 'We support lifting for generators, industrial machinery, modular plant enclosures, tanks, and other heavy commercial or industrial assets.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
  },
  {
    id: 'infrastructure-projects',
    number: '06',
    slug: 'supporting-infrastructure-projects',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Projects',
    summary:
      'Crane rental solutions for lifting and material-handling requirements associated with infrastructure development.',
    introduction:
      'Bridge viaducts, highway corridors, water treatment facilities, and utility developments operate under strict staging timelines and demanding terrain. We provide dependable crane rental aligned with civil engineering workflows.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy lattice-boom cranes lifting a precast concrete bridge girder across viaduct piers at twilight',
    icon: 'infrastructure',
    treatment: 'panoramic-horizon',
    diagramLabel: 'Span & Radius Envelope · Civil Viaduct',
    applications: [
      'Placing precast bridge beams, box culverts, and concrete retaining segments',
      'Handling large-diameter pipelines, valves, and pumping station assemblies',
      'Supporting road, rail, port, and utility corridor construction phases',
      'Hoisting heavy temporary works, piling rigs components, and site gantries',
    ],
    workflow: [
      { step: '01', title: 'Civil Scope & Schedule Review', detail: 'Review project milestones, component weights, and corridor access restrictions.' },
      { step: '02', title: 'Terrain & Setup Evaluation', detail: 'Inspect embankment proximity, ground preparation, and traffic management zones.' },
      { step: '03', title: 'Equipment Arrangement', detail: 'Select crane setup suitable for reach, terrain, and overnight or phased windows.' },
      { step: '04', title: 'Coordinated Site Support', detail: 'Execute planned infrastructure lifts alongside civil engineering supervisors.' },
    ],
    considerations: [
      'Road-closure windows and night-work lighting requirements',
      'Ground preparation near excavations, embankments, and bridge abutments',
      'Overhead power line clearances along utility corridors',
      'Multi-contractor coordination on active public infrastructure corridors',
    ],
    faqs: [
      {
        question: 'Do you support civil engineering contractors working on bridge, road, or utility sites?',
        answer: 'Yes. We work alongside civil contractors and project managers to coordinate crane rental for structural segments, utilities, and heavy site handling.',
      },
      {
        question: 'Can crane operations be scheduled for off-peak or night-time infrastructure windows?',
        answer: 'Project timing and access windows are discussed during initial planning so lifting support aligns with site permits and traffic controls.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'lifting-heavy-construction-materials', 'relocating-heavy-equipment'],
  },
  {
    id: 'factories-warehouses',
    number: '07',
    slug: 'handling-materials-at-factories-and-warehouses',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factories & Warehouses',
    summary:
      'Material-handling support for industrial facilities, factories and warehouse environments requiring heavy lifting.',
    introduction:
      'Distribution hubs, logistics terminals, and production yards routinely receive oversized components that exceed standard forklift capacity. We deliver responsive crane rental to keep yard throughput moving cleanly and safely.',
    image: IMAGES.warehouseLogistics,
    imageAlt: 'Crane handling heavy crated industrial materials in an ordered warehouse yard',
    icon: 'warehouse',
    treatment: 'grid-inset',
    diagramLabel: 'Yard Clearance Corridor · Material Staging',
    applications: [
      'Handling heavy steel coils, oversized pallets, and crated industrial goods',
      'Moving racking components, mezzanine steelwork, and dock levellers',
      'Transferring heavy inventory between yard storage and transport bays',
      'Supporting seasonal surges, facility fit-outs, and warehouse upgrades',
    ],
    workflow: [
      { step: '01', title: 'Facility Handling Brief', detail: 'Identify load types, yard layout, and peak logistics traffic hours.' },
      { step: '02', title: 'Access & Bay Review', detail: 'Confirm gate heights, apron turning space, and staging zones.' },
      { step: '03', title: 'Crane Dispatch Alignment', detail: 'Schedule crane support to fit warehouse dispatch and receiving windows.' },
      { step: '04', title: 'Efficient Material Handling', detail: 'Complete heavy yard lifts cleanly without obstructing active dock bays.' },
    ],
    considerations: [
      'Separating heavy crane zones from daily forklift and HGV traffic',
      'Apron pavement bearing capacity and drainage cover locations',
      'Canopy overhang clearance near loading bays',
      'Clear staging markings for inbound and outbound loads',
    ],
    faqs: [
      {
        question: 'When does a warehouse or factory need a crane instead of a heavy forklift?',
        answer: 'Cranes are suited to oversized loads, top-picked crates, rooftop units, or placements requiring reach over obstacles and transport trailers.',
      },
      {
        question: 'Can you support warehouse mezzanine or equipment fit-out projects?',
        answer: 'Yes. We provide crane rental for hoisting structural steelwork, conveyor modules, and heavy plant during warehouse installations.',
      },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'moving-industrial-machinery', 'machinery-installation-and-positioning'],
  },
  {
    id: 'machinery-installation',
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Positioning',
    summary:
      'Crane-assisted machinery installation and positioning support for industrial and manufacturing facilities.',
    introduction:
      'Lowering a precision manufacturing unit onto anchor bolts, concrete plinths, or upper plant decks leaves zero margin for guesswork. Our crane rental support prioritises measured descent, steady alignment, and close collaboration with your installation engineers.',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Precision crane-assisted machinery installation and positioning inside an industrial manufacturing hall',
    icon: 'positioning',
    treatment: 'precision-axis',
    diagramLabel: 'Micro-Descent Plumb Axis · Plinth Alignment',
    applications: [
      'Positioning turbines, chillers, generators, and CNC machining centres onto plinths',
      'Lowering process equipment through roof hatches or upper-level access openings',
      'Aligning multi-section industrial machinery modules during plant commissioning',
      'Assisting OEM technicians during new equipment installation',
    ],
    workflow: [
      { step: '01', title: 'Installation Spec Review', detail: 'Review load geometry, exact landing plinth coordinates, and lift tolerances.' },
      { step: '02', title: 'Access & Aperture Assessment', detail: 'Verify roof hatches, gantry clearances, and crane boom swing envelope.' },
      { step: '03', title: 'Rigging & Leveling Setup', detail: 'Plan lifting orientation so the unit arrives level over its mounting base.' },
      { step: '04', title: 'Precision Final Placement', detail: 'Lower and align machinery steadily in step with installation technicians.' },
    ],
    considerations: [
      'Exact orientation of control panels, service hatches, and anchor points',
      'Clear line-of-sight or signal coordination when lowering into enclosed bays',
      'Protection of finished factory floors and adjacent commissioned equipment',
      'Readiness of levelling shims, anchor bolts, and OEM installation staff',
    ],
    faqs: [
      {
        question: 'Can cranes assist with placing machinery through building roof openings or onto elevated decks?',
        answer: 'Yes. We review aperture sizes, boom reach, and load orientation ahead of time to coordinate crane-assisted placement onto upper decks or through roof hatches.',
      },
      {
        question: 'Do you coordinate with equipment suppliers and OEM installation engineers?',
        answer: 'Yes. We routinely align lift sequences directly with machinery suppliers, contractors, and in-house plant engineers.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'relocating-heavy-equipment', 'loading-and-unloading-equipment'],
  },
];

export interface EquipmentHotspot {
  id: string;
  number: string;
  label: string;
  title: string;
  x: number; // percentage from left
  y: number; // percentage from top
  summary: string;
  engineeringNote: string;
  siteFactor: string;
}

export const EQUIPMENT_HOTSPOTS: EquipmentHotspot[] = [
  {
    id: 'boom-positioning',
    number: '01',
    label: 'Boom Positioning',
    title: 'Boom Geometry & Operating Radius',
    x: 42,
    y: 28,
    summary:
      'Boom angle and telescopic extension govern both lifting height and horizontal reach from the crane centreline to the pick and set-down zones.',
    engineeringNote: 'Matched to vertical clearance, building parapet heights, and horizontal distance across site.',
    siteFactor: 'Evaluated against overhead obstructions and adjacent structures.',
  },
  {
    id: 'lifting-arrangement',
    number: '02',
    label: 'Lifting Arrangement',
    title: 'Hook Block & Rigging Configuration',
    x: 23,
    y: 44,
    summary:
      'The hoist line reeving, hook block, and rigging assembly connect the crane directly to the load lifting points while keeping the lift balanced.',
    engineeringNote: 'Configured to suit load shape, centre of gravity, and manufacturer attachment points.',
    siteFactor: 'Requires verified load weight and unobstructed vertical hoist path.',
  },
  {
    id: 'load-placement',
    number: '03',
    label: 'Load Placement',
    title: 'Controlled Swing Arc & Landing Zone',
    x: 20,
    y: 62,
    summary:
      'Smooth slewing and measured hook descent guide materials or machinery cleanly from delivery staging into their designated structural or facility position.',
    engineeringNote: 'Coordinated with site signallers, installation crews, and prepared laydown pads.',
    siteFactor: 'Landing surface readiness and clear approach corridor verified beforehand.',
  },
  {
    id: 'crane-structure',
    number: '04',
    label: 'Crane Structure',
    title: 'Superstructure, Cab & Counterweight Balance',
    x: 64,
    y: 62,
    summary:
      'The rotating superstructure houses the operator station, hoist winches, and counterweight arrangement engineered to counterbalance suspended loads.',
    engineeringNote: 'Selected around project load profiles and rear tail-swing clearance on site.',
    siteFactor: 'Checked for adequate slewing clearance around perimeter walls and plant.',
  },
  {
    id: 'site-positioning',
    number: '05',
    label: 'Site Positioning',
    title: 'Outrigger Deployment & Ground Support',
    x: 74,
    y: 84,
    summary:
      'Deployed outriggers and load-spreading pads transfer lifting forces evenly into the ground, establishing a level and stable operating platform.',
    engineeringNote: 'Planned around ground conditions, underground services, and access lane widths.',
    siteFactor: 'Site surface conditions are reviewed ahead of crane mobilisation.',
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  imageAlt: string;
  proportion: 'landscape' | 'tall' | 'wide' | 'portrait';
  typicalLifts: string[];
  relatedServiceSlug: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    number: '01',
    title: 'Construction and Building Development',
    shortDesc: 'Vertical material movement, facade handling, and structural hoisting for commercial and civil builds.',
    fullDesc:
      'From early structural framing to rooftop plant installation, we support commercial developers and main contractors with crane rental scheduled around live site logistics.',
    image: IMAGES.verticalCrane,
    imageAlt: 'Heavy crane operating at a modern architectural concrete building development',
    proportion: 'tall',
    typicalLifts: ['Precast concrete elements', 'Structural steel frames', 'Rooftop mechanical plant', 'Bulk site materials'],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    id: 'manufacturing',
    number: '02',
    title: 'Industrial Manufacturing',
    shortDesc: 'Precision crane support for production machinery installation, line moves, and plant maintenance.',
    fullDesc:
      'Production plants require careful coordination around existing utilities, flooring, and scheduled downtime. We support heavy machine moves, press placements, and OEM installations.',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Precision lifting of industrial turbine machinery inside a modern manufacturing facility',
    proportion: 'landscape',
    typicalLifts: ['Hydraulic presses & CNC centres', 'Process skids & boilers', 'Production line upgrades', 'Plant maintenance lifts'],
    relatedServiceSlug: 'moving-industrial-machinery',
  },
  {
    id: 'infrastructure',
    number: '03',
    title: 'Infrastructure Development',
    shortDesc: 'Heavy lifting for bridge girders, utility corridors, roadworks, and public civil works.',
    fullDesc:
      'Civil engineering projects demand dependable lifting solutions suited to demanding terrain, strict possession windows, and heavy precast or steel assemblies.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy lattice cranes lifting a concrete bridge girder on a twilight viaduct project',
    proportion: 'wide',
    typicalLifts: ['Precast bridge segments', 'Culverts & retaining walls', 'Pipeline & utility chambers', 'Temporary works gantries'],
    relatedServiceSlug: 'supporting-infrastructure-projects',
  },
  {
    id: 'warehouses',
    number: '04',
    title: 'Factories and Warehouses',
    shortDesc: 'Heavy cargo offloading, yard handling, and facility fit-out lifts for logistics environments.',
    fullDesc:
      'When incoming industrial freight or facility upgrades exceed forklift capability, our crane rental team delivers orderly loading, unloading, and yard placement.',
    image: IMAGES.warehouseLogistics,
    imageAlt: 'Mobile crane unloading heavy crated equipment beside an architectural logistics warehouse',
    proportion: 'landscape',
    typicalLifts: ['Flatbed trailer offloading', 'Oversized crated freight', 'Mezzanine structural steel', 'Dock & conveyor modules'],
    relatedServiceSlug: 'handling-materials-at-factories-and-warehouses',
  },
  {
    id: 'engineering-structural',
    number: '05',
    title: 'Engineering and Structural Projects',
    shortDesc: 'Coordinated crane positioning for fabricated steelwork, long-span trusses, and architectural assemblies.',
    fullDesc:
      'We partner with structural engineers and steelwork contractors to align boom geometry, pick sequences, and steady load holding during complex assemblies.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Crane holding a geometric fabricated steel truss into a contemporary building frame',
    proportion: 'tall',
    typicalLifts: ['Long-span roof trusses', 'Architectural steel canopies', 'Modular stair & core units', 'Custom steel fabrications'],
    relatedServiceSlug: 'installing-structural-components',
  },
  {
    id: 'equipment-relocation',
    number: '06',
    title: 'Industrial Equipment Relocation',
    shortDesc: 'Origin-to-destination lifting support for heavy generators, plant skids, and industrial assets.',
    fullDesc:
      'Moving critical industrial equipment between operational zones or sites demands clear preparation at both ends. We align lifting schedules with your transport and plant teams.',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Heavy mobile crane lifting an industrial generator unit during a plant relocation',
    proportion: 'portrait',
    typicalLifts: ['Standby power generators', 'Transformers & switchgear', 'Industrial storage tanks', 'Modular plant rooms'],
    relatedServiceSlug: 'relocating-heavy-equipment',
  },
];

export interface WorkflowStage {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: '01',
    title: 'Understand the Requirement',
    description:
      'Understand the project location, material-handling needs and lifting requirements.',
    deliverables: [
      'Clarify load type, approximate weight, and dimensions',
      'Identify target lift height, reach, and schedule window',
      'Confirm whether single-lift or multi-phase support is needed',
    ],
  },
  {
    number: '02',
    title: 'Assess the Site',
    description:
      'Review the site conditions, access requirements and relevant project considerations.',
    deliverables: [
      'Check entry clearances, standing footprint, and ground surface',
      'Note overhead structures, utilities, and perimeter constraints',
      'Coordinate access timing with site managers and transport deliveries',
    ],
  },
  {
    number: '03',
    title: 'Determine Equipment Requirements',
    description:
      'Identify the appropriate crane and lifting arrangement based on the project information.',
    deliverables: [
      'Match crane category and reach geometry to the lift profile',
      'Confirm rigging orientation and required setup space',
      'Provide a transparent project quotation for review',
    ],
  },
  {
    number: '04',
    title: 'Coordinate the Operation',
    description:
      'Coordinate the necessary lifting arrangements and project requirements.',
    deliverables: [
      'Align arrival times with material deliveries and installation crews',
      'Confirm site contacts, staging areas, and lift sequence',
      'Review operational readiness before mobilisation',
    ],
  },
  {
    number: '05',
    title: 'Complete the Lifting Support',
    description:
      'Provide the agreed crane rental and lifting support for the project.',
    deliverables: [
      'Mobilise and position equipment cleanly within the designated zone',
      'Execute the scheduled lifts in coordination with site personnel',
      'Demobilise promptly once placement and sign-off are complete',
    ],
  },
];

export interface ProjectEntry {
  slug: string;
  number: string;
  title: string;
  industry: string;
  serviceCategory: string;
  serviceSlug: string;
  location: string;
  isSamplePlaceholder: boolean;
  summary: string;
  scopeDetails: string;
  considerations: string[];
  image: string;
  imageAlt: string;
  layoutSize: 'hero-wide' | 'tall' | 'standard' | 'wide';
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'sample-viaduct-girder-placement',
    number: '01',
    title: 'Elevated Viaduct Precast Girder Placement',
    industry: 'Infrastructure Development',
    serviceCategory: 'Supporting Infrastructure Projects',
    serviceSlug: 'supporting-infrastructure-projects',
    location: 'Regional Transport Corridor (Sample Showcase)',
    isSamplePlaceholder: true,
    summary:
      'Illustrative project example demonstrating coordinated crane support for hoisting precast bridge girders onto elevated piers during an off-peak corridor window.',
    scopeDetails:
      'This sample portfolio entry illustrates how Kestrel Lifting structures crane positioning, dual-crane coordination, and twilight possession scheduling for civil infrastructure contractors. Replace with verified completed project photography and approved location details upon publication.',
    considerations: [
      'Coordinated crane standing pads adjacent to bridge pier foundations',
      'Timed lifting window aligned with corridor traffic management',
      'Clear staging lane for girder transport trailers',
    ],
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Sample showcase of heavy lattice cranes placing a concrete viaduct bridge girder at twilight',
    layoutSize: 'hero-wide',
  },
  {
    slug: 'sample-architectural-steel-truss-erection',
    number: '02',
    title: 'Commercial Frame Long-Span Steel Truss Installation',
    industry: 'Engineering and Structural Projects',
    serviceCategory: 'Installing Structural Components',
    serviceSlug: 'installing-structural-components',
    location: 'Metropolitan Commercial District (Sample Showcase)',
    isSamplePlaceholder: true,
    summary:
      'Illustrative project example showing precision hoisting and alignment of fabricated steel trusses within a multi-storey structural frame.',
    scopeDetails:
      'This sample entry demonstrates our approach to structural component installation where steady hook positioning and clear communication with steelwork crews keep erection phases on schedule. Ready to be populated with verified project documentation.',
    considerations: [
      'Sequenced truss picks from adjacent perimeter laydown zone',
      'Controlled boom elevation clearing erected structural columns',
      'Synchronised hold periods for bolting and alignment checks',
    ],
    image: IMAGES.structuralSteel,
    imageAlt: 'Sample showcase of crane hoisting a steel truss into a contemporary building frame',
    layoutSize: 'tall',
  },
  {
    slug: 'sample-manufacturing-press-positioning',
    number: '03',
    title: 'Industrial Manufacturing Press Installation',
    industry: 'Industrial Manufacturing',
    serviceCategory: 'Machinery Installation and Positioning',
    serviceSlug: 'machinery-installation-and-positioning',
    location: 'Industrial Production Park (Sample Showcase)',
    isSamplePlaceholder: true,
    summary:
      'Illustrative project example highlighting heavy machinery movement and controlled positioning inside a modern manufacturing hall.',
    scopeDetails:
      'This sample case study illustrates how crane support is planned around facility bay clearances, floor loading considerations, and OEM installation milestones. Actual client records will replace this placeholder upon approval.',
    considerations: [
      'Verified overhead bay clearance and balanced lifting rig',
      'Protected floor path from receiving bay to mounting plinth',
      'Close coordination with plant engineers during final set-down',
    ],
    image: IMAGES.industrialMachinery,
    imageAlt: 'Sample showcase of precision crane moving an industrial press inside a manufacturing hall',
    layoutSize: 'standard',
  },
  {
    slug: 'sample-power-unit-plant-relocation',
    number: '04',
    title: 'Heavy Industrial Generator Relocation',
    industry: 'Industrial Equipment Relocation',
    serviceCategory: 'Relocating Heavy Equipment',
    serviceSlug: 'relocating-heavy-equipment',
    location: 'Energy & Process Complex (Sample Showcase)',
    isSamplePlaceholder: true,
    summary:
      'Illustrative project example depicting crane-assisted rigging and relocation of a large industrial generator assembly within an active plant.',
    scopeDetails:
      'This sample showcase represents end-to-end lifting coordination for heavy asset relocation between operational pads, ensuring access lanes, rigging points, and foundation preparation are aligned beforehand.',
    considerations: [
      'Clearance around surrounding process pipe racks and walkways',
      'Coordinated origin lift and destination pad placement',
      'Levelled outrigger deployment within constrained yard corridors',
    ],
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Sample showcase of a mobile crane lifting a large industrial generator unit',
    layoutSize: 'tall',
  },
  {
    slug: 'sample-warehouse-freight-offloading',
    number: '05',
    title: 'Logistics Facility Heavy Crate Offloading',
    industry: 'Factories and Warehouses',
    serviceCategory: 'Loading and Unloading Equipment',
    serviceSlug: 'loading-and-unloading-equipment',
    location: 'Harbour Logistics Hub (Sample Showcase)',
    isSamplePlaceholder: true,
    summary:
      'Illustrative project example showing mobile crane support transferring oversized crated industrial machinery from flatbed transport to warehouse receiving.',
    scopeDetails:
      'This sample entry demonstrates scheduled crane-and-trailer coordination for warehouse and factory operators receiving heavy equipment beyond standard forklift capacity.',
    considerations: [
      'Parallel crane and flatbed staging across the main yard apron',
      'Direct lift transfer avoiding disruption to active loading bays',
      'Confirmed lifting points and ground set-down clearances',
    ],
    image: IMAGES.warehouseLogistics,
    imageAlt: 'Sample showcase of a mobile crane unloading crated industrial machinery at a warehouse',
    layoutSize: 'wide',
  },
];

export interface EquipmentCategory {
  number: string;
  name: string;
  suitability: string;
  description: string;
  keyApplications: string[];
  image: string;
  imageAlt: string;
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    number: '01',
    name: 'Mobile Telescopic Cranes',
    suitability: 'Rapid setup · Urban construction & yard handling',
    description:
      'Hydraulically extending telescopic booms suited to flexible site access, scheduled transport offloading, machinery moves, and single- or multi-day commercial lifts.',
    keyApplications: [
      'Loading and unloading flatbed machinery deliveries',
      'Factory and warehouse heavy material handling',
      'Commercial site structural and mechanical lifts',
    ],
    image: IMAGES.equipment3D,
    imageAlt: '3D technical visualization of a mobile telescopic crane with deployed outriggers',
  },
  {
    number: '02',
    name: 'All-Terrain Lifting Configurations',
    suitability: 'Variable ground · Construction & industrial complexes',
    description:
      'Engineered to travel between road corridors and unimproved project grounds while providing adaptable boom geometry for heavy industrial relocations and structural work.',
    keyApplications: [
      'Heavy industrial equipment relocation',
      'Structural steel and precast concrete positioning',
      'Multi-zone plant maintenance and installation',
    ],
    image: IMAGES.equipmentRelocation,
    imageAlt: 'All-terrain crane rigged for heavy industrial equipment relocation',
  },
  {
    number: '03',
    name: 'Lattice-Boom & Heavy Site Cranes',
    suitability: 'Extended reach · Civil infrastructure & major structures',
    description:
      'High-rigidity lattice boom arrangements used where extended operating radius, sustained elevation, or large civil and structural components govern the lift envelope.',
    keyApplications: [
      'Bridge girder and civil viaduct placement',
      'Major structural frame erection',
      'Sustained heavy infrastructure project phases',
    ],
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Lattice-boom cranes positioned for heavy infrastructure girder placement',
  },
  {
    number: '04',
    name: 'Site & High-Rise Hoisting Support',
    suitability: 'Multi-level builds · Continuous construction movement',
    description:
      'Tailored crane rental arrangements supporting vertical construction logistics where building height, facade proximity, and tight site boundaries guide equipment selection.',
    keyApplications: [
      'High-rise material hoisting and deck distribution',
      'Curtain wall, facade, and roof-structure positioning',
      'Coordinated phased building construction support',
    ],
    image: IMAGES.verticalCrane,
    imageAlt: 'Heavy site crane hoisting materials beside a multi-storey modern building',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Project-Focused Crane Rental Solutions',
    description:
      'Every enquiry starts with your load profile, site constraints, and schedule—not a one-size-fits-all equipment dispatch.',
  },
  {
    number: '02',
    title: 'Support for Diverse Lifting Requirements',
    description:
      'From unloading a single industrial crate at a warehouse to coordinated structural erection on civil sites, our services scale to the brief.',
  },
  {
    number: '03',
    title: 'Industrial and Construction Handling Experience',
    description:
      'Structured coordination designed for contractors, plant engineers, logistics coordinators, and commercial project managers.',
  },
  {
    number: '04',
    title: 'Equipment Selection Based on Project Needs',
    description:
      'Crane configuration is matched to reach geometry, site access, and material dimensions rather than forcing unsuitable machinery onto site.',
  },
  {
    number: '05',
    title: 'Attention to Site Conditions and Coordination',
    description:
      'We account for ground surfaces, access corridors, delivery timing, and adjacent structures before mobilisation begins.',
  },
  {
    number: '06',
    title: 'Flexible Service Discussions',
    description:
      'Direct, practical communication from initial quotation through final lift completion—making it straightforward to refine scope as projects evolve.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What types of crane rental services do you provide?',
    answer:
      'We provide crane rental and heavy lifting support across eight core areas: lifting heavy construction materials, moving industrial machinery, loading and unloading equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling materials at factories and warehouses, and crane-assisted machinery installation and positioning.',
    category: 'Services',
  },
  {
    question: 'Can I rent a crane for construction projects?',
    answer:
      'Yes. We support commercial, residential, and civil construction projects with crane rental for hoisting heavy building materials, precast elements, mechanical plant, and structural steel components.',
    category: 'Construction',
  },
  {
    question: 'Do you provide crane support for industrial machinery movement?',
    answer:
      'Yes. We assist manufacturing facilities, factories, and industrial contractors with moving, installing, positioning, and relocating heavy production machinery and plant assemblies.',
    category: 'Industrial',
  },
  {
    question: 'Can cranes be used for loading and unloading heavy equipment?',
    answer:
      'Yes. We regularly provide crane support for transferring heavy machinery, crated industrial goods, and fabricated assemblies between flatbed transport trailers and designated site or yard areas.',
    category: 'Logistics',
  },
  {
    question: 'Do you support structural component installation?',
    answer:
      'Yes. Our crane rental services support positioning and holding structural steelwork, roof trusses, precast beams, and architectural framing during installation by your site erection teams.',
    category: 'Construction',
  },
  {
    question: 'Can I request crane rental for factory and warehouse operations?',
    answer:
      'Yes. We work with factory and warehouse operators to handle heavy materials, unload oversized deliveries, and support internal or yard equipment upgrades.',
    category: 'Industrial',
  },
  {
    question: 'What information is required to request a crane rental quote?',
    answer:
      'Helpful details include the project location, type of service needed, approximate weight and dimensions of the load, expected lift height or horizontal reach, site access notes, and your target project date. If you do not yet have every measurement, share what you know and our team will talk through the rest.',
    category: 'Quotation',
  },
  {
    question: 'How do I discuss my project requirements?',
    answer:
      'You can submit your lifting brief through our interactive Project Requirement Planner, call our project coordination desk directly, or reach out via email or WhatsApp to schedule a discussion.',
    category: 'Process',
  },
  {
    question: 'Do you provide crane support for infrastructure projects?',
    answer:
      'Yes. We provide crane rental solutions for civil engineering and infrastructure developments, including bridge components, utility installations, roadworks, and heavy site material handling.',
    category: 'Infrastructure',
  },
  {
    question: 'How can I contact your team for a lifting requirement?',
    answer:
      'Use the Request a Quote page for structured project enquiries, visit our Contact page for phone, email, and WhatsApp links, or submit the requirement form directly on the homepage.',
    category: 'Contact',
  },
];

export interface InsightArticle {
  slug: string;
  number: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'preparing-your-site-for-crane-rental',
    number: '01',
    category: 'Crane Selection Guidance',
    title: 'How to Prepare a Project Brief for Accurate Crane Selection',
    readTime: '5 min read',
    excerpt:
      'Why sharing load weight, working radius, and ground access conditions early leads to smoother equipment selection and fewer on-site delays.',
    image: IMAGES.heroCrane,
    imageAlt: 'Architectural view of a heavy crane positioned at a construction project at dusk',
    sections: [
      {
        heading: 'Why Working Radius Matters as Much as Load Weight',
        body: 'Many first-time lifting briefs list only the weight of the component being moved. In crane engineering, however, horizontal distance from the crane centreline to the pick and placement points—the working radius—plays an equally decisive role in determining the required crane arrangement.',
      },
      {
        heading: 'Evaluating Ground Conditions and Access Corridors',
        body: 'Before a crane reaches its standing position, gate widths, turning radii, overhead cables, and pavement load-bearing surfaces all shape what equipment can operate efficiently. Noting underground voids, drains, or soft verges early allows proper ground-support planning.',
      },
      {
        heading: 'Synchronising Deliveries with Lift Windows',
        body: 'Aligning flatbed transport arrival with crane setup reduces yard congestion and keeps pick cycles concise. Sharing your preferred staging lane helps ensure the crane and delivery vehicle work side by side without awkward double-handling.',
      },
    ],
    keyTakeaways: [
      'Provide both approximate load weight and maximum horizontal reach from the standing zone.',
      'Share site photos or layout sketches showing access gates and overhead clearances.',
      'Coordinate delivery trailer timing with crane setup to eliminate idle wait windows.',
    ],
  },
  {
    slug: 'planning-industrial-machinery-moves',
    number: '02',
    category: 'Industrial Machinery Handling',
    title: 'Key Considerations When Moving Heavy Industrial Machinery',
    readTime: '6 min read',
    excerpt:
      'Coordinating centre-of-gravity checks, overhead bay clearances, and plant schedules before lifting high-value manufacturing equipment.',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Industrial crane hoisting heavy stainless-steel manufacturing equipment inside a facility',
    sections: [
      {
        heading: 'Understanding Asymmetric Weight Distribution',
        body: 'Industrial presses, generators, and CNC machines rarely have uniform weight distribution. Reviewing manufacturer manuals and designated lifting lugs ensures rigging keeps the unit level from lift-off through final placement.',
      },
      {
        heading: 'Working Within Live Facility Constraints',
        body: 'Factories contain overhead busbars, ventilation ducting, pipework, and active production walkways. Mapping the full travel envelope—vertically and horizontally—prevents last-minute clearances issues during tight shutdown windows.',
      },
      {
        heading: 'Preparing the Destination Plinth in Advance',
        body: 'Having anchor layouts, levelling plates, and OEM technicians ready at the landing zone lets the crane complete controlled placement in a single continuous sequence.',
      },
    ],
    keyTakeaways: [
      'Consult manufacturer lifting drawings to locate true centre of gravity and attachment points.',
      'Measure door apertures, roof trusses, and overhead services along the entire lift path.',
      'Ensure utilities are safely isolated and destination foundations are prepared prior to crane arrival.',
    ],
  },
  {
    slug: 'structural-steel-hoisting-coordination',
    number: '03',
    category: 'Construction Equipment',
    title: 'Coordinating Crane Support for Structural Component Installation',
    readTime: '4 min read',
    excerpt:
      'Practical sequencing principles for steel erection crews and site managers installing beams, trusses, and precast structural units.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Heavy crane positioning a geometric fabricated steel truss into a building frame',
    sections: [
      {
        heading: 'Sequencing Laydown Areas to Minimise Swing Arc',
        body: 'Staging steel members in installation order within the crane’s primary working arc cuts cycle times and keeps erection crews productive without crowding the structural footprint.',
      },
      {
        heading: 'Accounting for Progressive Site Enclosure',
        body: 'As columns and perimeter beams go up, crane standing positions can become boxed in. Planning exit routes and phased setup positions keeps the crane accessible throughout the build.',
      },
      {
        heading: 'Clear Signalling and Hold Control',
        body: 'Structural alignment requires steady hook holding while ironworkers fit connections. Designating a single clear communication protocol between the erection team and crane operator keeps every lift predictable.',
      },
    ],
    keyTakeaways: [
      'Sequence steel deliveries to match the exact order of erection.',
      'Verify crane exit paths before enclosing perimeter bays.',
      'Factor wind exposure into schedules for large-surface trusses and facade panels.',
    ],
  },
  {
    slug: 'infrastructure-lifting-site-logistics',
    number: '04',
    category: 'Infrastructure Project Support',
    title: 'Managing Lifting Logistics on Civil Infrastructure Corridors',
    readTime: '5 min read',
    excerpt:
      'How civil contractors align crane setup, ground preparation, and limited corridor access windows on bridge and utility developments.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy cranes working on an elevated concrete viaduct bridge at twilight',
    sections: [
      {
        heading: 'Preparing Stable Standing Zones on Civil Ground',
        body: 'Road corridors, bridge approaches, and utility easements often sit near embankments or excavations. Verifying ground compaction and standoff distances from trench edges is foundational to every civil lift.',
      },
      {
        heading: 'Maximising Off-Peak Possession Windows',
        body: 'When lane closures or night-time work windows apply, pre-positioning rigging, lighting, and delivery trailers ensures every minute of the approved possession window goes toward productive placement.',
      },
      {
        heading: 'Coordinating Multi-Discipline Site Teams',
        body: 'Civil works bring together traffic control, concrete teams, hauliers, and structural inspectors. Early pre-lift briefings keep everyone aligned on staging zones and lift sequence.',
      },
    ],
    keyTakeaways: [
      'Inspect embankment stability and standoff zones well ahead of crane mobilisation.',
      'Pre-stage transport trailers and site lighting before night-time possession windows open.',
      'Align civil engineers, haulage crews, and crane coordinators on a unified lift sequence.',
    ],
  },
  {
    slug: 'warehouse-heavy-offloading-guide',
    number: '05',
    category: 'Material Handling',
    title: 'When Warehouse & Factory Operations Require Mobile Crane Support',
    readTime: '4 min read',
    excerpt:
      'Recognising when oversized deliveries, top-picked crates, or rooftop units call for crane-assisted material handling instead of forklifts.',
    image: IMAGES.warehouseLogistics,
    imageAlt: 'Mobile crane unloading a heavy industrial crate beside a minimalist warehouse',
    sections: [
      {
        heading: 'Beyond Forklift Capacity and Reach',
        body: 'Forklifts excel at palletised dock movement, but top-lifted industrial crates, wide machinery skids, or deliveries requiring lift-and-swing over yard obstacles call for the vertical control of a mobile crane.',
      },
      {
        heading: 'Protecting Daily Warehouse Throughput',
        body: 'By designating a clear crane transfer zone on the yard apron and coordinating trailer arrival times, heavy equipment can be offloaded cleanly without blocking routine dispatch docks.',
      },
      {
        heading: 'Supporting Warehouse Upgrades and Fit-Outs',
        body: 'Beyond routine deliveries, cranes streamline hoisting mezzanine steelwork, automated storage components, and rooftop mechanical units during facility expansions.',
      },
    ],
    keyTakeaways: [
      'Use crane support for top-rigged crates, oversized loads, or reaches over yard obstacles.',
      'Segregate the crane transfer zone from daily forklift and truck lanes.',
      'Verify apron drainage covers and canopy heights prior to crane arrival.',
    ],
  },
  {
    slug: 'precision-machinery-positioning-checklist',
    number: '06',
    category: 'Machinery Installation',
    title: 'Pre-Lift Checklist for Precision Machinery Installation',
    readTime: '5 min read',
    excerpt:
      'A practical coordination checklist for project managers and OEM engineers preparing for crane-assisted machinery positioning.',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Heavy hydraulic crane rigging a precision industrial generator assembly',
    sections: [
      {
        heading: 'Confirming Orientation Before Lift-Off',
        body: 'Rotating a multi-tonne assembly once it is suspended in a tight bay can be impractical. Verifying transport trailer orientation before arrival allows the crane to lift and lower the machine directly into alignment.',
      },
      {
        heading: 'Checking Roof Hatches and Access Openings',
        body: 'When lowering plant through upper-level openings or roof apertures, measuring both structural clearance and sling angle clearance ensures clean entry without contact against perimeter framing.',
      },
      {
        heading: 'Aligning Post-Lift Handover',
        body: 'Ensuring shims, torque tools, and alignment gauges are staged beside the plinth allows installation engineers to confirm placement promptly before rigging is released.',
      },
    ],
    keyTakeaways: [
      'Confirm trailer loading direction so equipment arrives oriented for direct placement.',
      'Account for rigging height and spreader beam clearances inside access apertures.',
      'Stage installation tools and OEM personnel at the plinth prior to final descent.',
    ],
  },
];
