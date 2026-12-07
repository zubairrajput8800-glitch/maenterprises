import { SingleRateItem, VisitChargeItem } from '../types/service';

export const visitAndInspectionCharges: VisitChargeItem[] = [
  {
    id: 'visit-normal',
    title: 'Normal Site Visit',
    price: '₹1,000',
    description: 'On-site technician visit for general physical site assessment, scope inspection, and preliminary estimation.',
    badge: 'Standard',
    image: '/assets/hero-plumbing-sanitary-hd.png'
  },
  {
    id: 'visit-plumbing',
    title: 'Plumbing Site Inspection',
    price: '₹1,500',
    description: 'Specialized plumbing engineering inspection, water pressure line diagnostics, fixture assessment, and spot scope estimation.',
    badge: 'Plumbing',
    image: '/assets/hd-pressure-test.jpg'
  },
  {
    id: 'visit-leakage',
    title: 'Leakage Inspection',
    price: '₹2,000',
    description: 'Diagnostic seepage and hidden pipe leakage investigation using pressure testing and water supply line diagnostics.',
    badge: 'Diagnostic',
    image: '/assets/hd-leak-repair.jpg'
  },
  {
    id: 'visit-emergency',
    title: 'Emergency Visit',
    price: '₹3,000',
    description: 'Paid priority breakdown response for critical water pipe bursts or severe plumbing failures. (Paid visit type; subject to technician dispatch availability).',
    badge: 'Priority Dispatch',
    image: '/assets/hd-pipe-repair.jpg',
    notes: 'Paid priority visit type. Does not imply 24/7 or guaranteed response time.'
  },
  {
    id: 'visit-detailed-estimate',
    title: 'Detailed Site Inspection + Estimate',
    price: '₹3,500',
    description: 'Comprehensive physical measurement, line drawings/BOQ preparation, and itemized quotation for full flat/villa projects.',
    badge: 'Comprehensive',
    image: '/assets/hd-labour-material.jpg'
  },
  {
    id: 'visit-outstation',
    title: 'Outstation Site Visit',
    price: 'Starting ₹5,000',
    description: 'Specialized technical survey outside the standard Noida, Greater Noida, and Ghaziabad corridor. Distance-based logistics apply.',
    image: '/assets/hd-building-plumbing.jpg',
    notes: 'Starting price varies based on travel distance and travel duration.'
  }
];

export interface ContractorIndicativeRate {
  id: string;
  name: string;
  rateRange: string;
  unit: string;
  category: string;
  description: string;
  image: string;
  badge?: string;
}

export const contractorIndicativeRates: ContractorIndicativeRate[] = [
  {
    id: 'indicative-plumbing-point',
    name: 'Plumbing Point',
    rateRange: '₹700 – 1,200',
    unit: 'Per Point',
    category: 'Plumbing Work',
    description: 'Hot & cold CPVC/UPVC water supply point installation with pressure-tested concealment in wall chase.',
    image: '/assets/plumbing-point-installation-hd.jpg',
    badge: 'Standard'
  },
  {
    id: 'indicative-bathroom-plumbing',
    name: 'Bathroom Plumbing',
    rateRange: '₹15,000 – 25,000',
    unit: 'Per Bath',
    category: 'Plumbing Work',
    description: 'Complete turnkey bathroom plumbing including sanitaryware, concealed diverters, WC cistern & drainage trap.',
    image: '/assets/real-bathroom-premium.jpg',
    badge: 'Turnkey'
  },
  {
    id: 'indicative-sewer-pipeline',
    name: 'Sewer Pipe Line',
    rateRange: '₹350 – 650',
    unit: 'Per Meter',
    category: 'Sewer Line Work',
    description: 'Underground heavy-duty SWR sewer main line laying in excavated trench with standard gradient leveling.',
    image: '/assets/sewer-pipeline-trench-hd.jpg',
    badge: 'Underground'
  },
  {
    id: 'indicative-drain-pipeline',
    name: 'Drain Pipe Line',
    rateRange: '₹350 – 650',
    unit: 'Per Meter',
    category: 'Drain Line Work',
    description: 'Storm water, surface runoff and grey water drain pipeline laying with watertight joint connections.',
    image: '/assets/real-drain-line.jpg',
    badge: 'Drainage'
  },
  {
    id: 'indicative-water-pipeline',
    name: 'Water Pipeline',
    rateRange: '₹250 – 450',
    unit: 'Per Meter',
    category: 'Water Pipeline Work',
    description: 'Main incoming and distribution water supply pipeline laying in trench with hydrostatic pressure testing.',
    image: '/assets/real-water-pipeline.jpg',
    badge: 'Water Supply'
  },
  {
    id: 'indicative-brick-chamber',
    name: 'Brick Chamber',
    rateRange: '₹5,000 – 9,000',
    unit: 'Per No.',
    category: 'Brick Chamber Work',
    description: 'First-class red brick masonry inspection chamber with smooth cement plaster, benching, and cast iron / SFRC cover frame.',
    image: '/assets/real-brick-chamber.jpg',
    badge: 'Masonry'
  },
  {
    id: 'indicative-rcc-chamber',
    name: 'RCC Chamber',
    rateRange: '₹7,000 – 12,000',
    unit: 'Per No.',
    category: 'RCC Chamber Work',
    description: 'Reinforced cement concrete (RCC) heavy-duty inspection manhole chamber, cast-in-situ or precast with heavy traffic load rating.',
    image: '/assets/real-rcc-chamber.jpg',
    badge: 'Heavy Duty'
  }
];

export const contractorCoreServices = [
  {
    id: 'core-plumbing',
    title: 'Plumbing Work',
    rate: '₹700 – 1,200 / Point',
    image: '/assets/contractor-plumbing-work.jpg',
    desc: 'Sanitary fittings, diverters, commodes, vanity basins and CPVC concealed pipelines with zero-leak testing.'
  },
  {
    id: 'core-sewer',
    title: 'Sewer Line Work',
    rate: '₹350 – 650 / Meter',
    image: '/assets/contractor-sewer-line.jpg',
    desc: 'External underground sewer main pipeline trench excavation, slope leveling and connection to municipal mains.'
  },
  {
    id: 'core-drain',
    title: 'Drain Line Work',
    rate: '₹350 – 650 / Meter',
    image: '/assets/contractor-drain-line.jpg',
    desc: 'Heavy-duty storm water, rainwater harvesting and wastewater drainage trench installation.'
  },
  {
    id: 'core-rcc',
    title: 'RCC Chamber Work',
    rate: '₹7,000 – 12,000 / No.',
    image: '/assets/contractor-rcc-chamber.jpg',
    desc: 'Reinforced cement concrete heavy inspection manholes engineered for driveways, basements and commercial loads.'
  },
  {
    id: 'core-brick',
    title: 'Brick Chamber Work',
    rate: '₹5,000 – 9,000 / No.',
    image: '/assets/contractor-brick-chamber.jpg',
    desc: 'Custom brick masonry inspection pits with waterproof cement rendering, haunching and sealed cover frames.'
  },
  {
    id: 'core-water',
    title: 'Water Pipeline Work',
    rate: '₹250 – 450 / Meter',
    image: '/assets/contractor-water-pipeline.jpg',
    desc: 'External trench water pipelines, pump room rising mains, overhead tank supply and booster pressure lines.'
  }
];

export const all77Services: SingleRateItem[] = [
  {
    id: 'civil-plumb-point',
    name: 'Plumbing Point Installation',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 700,
    priceFormatted: '₹700 – 1,200',
    unit: 'Per Point',
    description: 'Hot & cold CPVC/UPVC water supply point installation with pressure-tested concealment in wall chase.',
    image: '/assets/plumbing-point-installation-hd.jpg'
  },
  {
    id: 'civil-sewer-line',
    name: 'Sewer Pipe Line Installation',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 350,
    priceFormatted: '₹350 – 650',
    unit: 'Per Meter',
    description: 'Underground heavy-duty SWR sewer main line laying in excavated trench with standard gradient leveling.',
    image: '/assets/sewer-pipeline-trench-hd.jpg'
  },
  {
    id: 'civil-drain-line',
    name: 'Drain Pipe Line Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 350,
    priceFormatted: '₹350 – 650',
    unit: 'Per Meter',
    description: 'Storm water, surface runoff and grey water drain pipeline laying with watertight joint connections.',
    image: '/assets/real-drain-line.jpg'
  },
  {
    id: 'civil-water-pipeline',
    name: 'Water Pipeline Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 250,
    priceFormatted: '₹250 – 450',
    unit: 'Per Meter',
    description: 'Main incoming and distribution water supply pipeline laying in trench with hydrostatic pressure testing.',
    image: '/assets/real-water-pipeline.jpg'
  },
  {
    id: 'civil-brick-chamber',
    name: 'Brick Chamber Masonry Work',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 5000,
    priceFormatted: '₹5,000 – 9,000',
    unit: 'Per No.',
    description: 'First-class red brick masonry inspection chamber with smooth cement plaster, benching, and cover frame.',
    image: '/assets/real-brick-chamber.jpg'
  },
  {
    id: 'civil-rcc-chamber',
    name: 'RCC Chamber Work (Heavy Duty)',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 7000,
    priceFormatted: '₹7,000 – 12,000',
    unit: 'Per No.',
    description: 'Precast or cast-in-situ reinforced cement concrete inspection chamber engineered for heavy traffic.',
    image: '/assets/real-rcc-chamber.jpg'
  },
  {
    id: 'civil-bathroom-turnkey',
    name: 'Bathroom Plumbing (Turnkey)',
    category: 'Civil & Sewerage Contracting',
    serviceType: 'plumbing',
    startingPrice: 15000,
    priceFormatted: '₹15,000 – 25,000',
    unit: 'Per Bath',
    description: 'Complete turnkey bathroom plumbing including sanitaryware, concealed diverters, WC cistern & drainage trap.',
    image: '/assets/real-bathroom-premium.jpg'
  },
  {
    id: 'plumb-bath-sada',
    name: 'Bathroom Sada Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 8000,
    priceFormatted: '₹8,000',
    unit: 'starting price',
    description: 'Standard bathroom sanitaryware and tap installation including bib cocks, angle valves, shower rose, and waste couplings.',
    image: '/assets/bathroom-sada-fitting-hd.jpg'
  },
  {
    id: 'plumb-bath-premium',
    name: 'Bathroom Premium Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 12000,
    priceFormatted: '₹12,000',
    unit: 'starting price',
    description: 'Luxury bathroom fixture installation for branded concealed diverters, thermostatic mixers, rain showers, and designer counters.',
    image: '/assets/bathroom-premium-fitting-hd.webp'
  },
  {
    id: 'plumb-cpvc-concealed-bath',
    name: 'CPVC Concealed Bathroom Fitting',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 9000,
    priceFormatted: '₹9,000',
    unit: 'starting price',
    description: 'Complete concealed CPVC pipeline routing within wall chases for hot and cold water points, including hydrostatic pressure testing.',
    image: '/assets/real-bathroom-concealed.jpg'
  },
  {
    id: 'plumb-shower-install',
    name: 'Shower Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Ceiling or wall-mounted shower arm, showerhead, and flange mounting with leak-proof Teflon thread sealing.',
    image: '/assets/shower-installation-hd.jpg'
  },
  {
    id: 'plumb-wall-mixer',
    name: 'Wall Mixer Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1000,
    priceFormatted: '₹1,000',
    unit: 'starting price',
    description: 'Dual hot-cold wall mixer mounting with precision center-to-center brass crank alignment and flange fitting.',
    image: '/assets/real-diverter-mixer.jpg'
  },
  {
    id: 'plumb-diverter-2in1',
    name: '2-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Concealed 2-in-1 diverter valve installation controlling overhead shower and spout output from a single cartridge.',
    image: '/assets/real-diverter-mixer.jpg'
  },
  {
    id: 'plumb-diverter-3in1',
    name: '3-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Concealed 3-way diverter valve setup routing flow across overhead shower, hand shower, and bath tub/bucket spout.',
    image: '/assets/real-diverter-mixer.jpg'
  },
  {
    id: 'plumb-diverter-4in1',
    name: '4-in-1 Diverter Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'High-end multi-function thermostatic diverter body installation for luxury shower panels and body jets.',
    image: '/assets/real-diverter-mixer.jpg'
  },
  {
    id: 'plumb-hand-shower',
    name: 'Hand Shower Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 600,
    priceFormatted: '₹600',
    unit: 'starting price',
    description: 'Wall bracket mounting, flexible chrome hose connection, and water flow test for hand shower wand.',
    image: '/assets/real-shower-install.jpg'
  },
  {
    id: 'plumb-health-faucet',
    name: 'Health Faucet Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Bidet spray wall hook mounting, stainless steel braided hose hookup to angle valve, and trigger leak testing.',
    image: '/assets/real-health-faucet.jpg'
  },
  {
    id: 'plumb-geyser-install',
    name: 'Geyser Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Heavy anchor bolt wall mounting for 10L–25L storage or instant water heaters, inlet/outlet hookup, and safety valve fitting.',
    image: '/assets/real-geyser-install.jpg'
  },
  {
    id: 'plumb-geyser-conn',
    name: 'Geyser Hot-Cold Connection',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Connection of braided stainless steel connection pipes from geyser to concealed CPVC hot and cold wall ports.',
    image: '/assets/real-geyser-install.jpg'
  },
  {
    id: 'plumb-angle-valve',
    name: 'Angle Valve Installation',
    category: 'Bathroom Plumbing & Fitting',
    serviceType: 'plumbing',
    startingPrice: 300,
    priceFormatted: '₹300',
    unit: 'starting price',
    description: 'Quarter-turn chrome brass angle cock mounting for wash basins, geysers, and flush tanks with wall flanges.',
    image: '/assets/real-bathroom-sada.jpg'
  },
  {
    id: 'plumb-western-wc',
    name: 'Western WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Floor-mounted European water closet (EWC) alignment, wax ring/gasket seating, floor bolting, and silicone sealing.',
    image: '/assets/real-western-wc.jpg'
  },
  {
    id: 'plumb-wallhung-wc',
    name: 'Wall Hung WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 3000,
    priceFormatted: '₹3,000',
    unit: 'starting price',
    description: 'Mounting wall-hung toilet pan on concealed chair bracket, waste pipe gasket fitting, and weight-bearing torque check.',
    image: '/assets/real-wall-hung-wc.jpg'
  },
  {
    id: 'plumb-indian-wc',
    name: 'Indian WC Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1800,
    priceFormatted: '₹1,800',
    unit: 'starting price',
    description: 'Traditional Orissa pan / squatting pan leveling, P-trap connection, bedding cement mortar base, and joint sealing.',
    image: '/assets/real-indian-wc.jpg'
  },
  {
    id: 'plumb-flush-tank',
    name: 'Flush Tank Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1200,
    priceFormatted: '₹1,200',
    unit: 'starting price',
    description: 'External PVC dual-flush cistern mounting, inlet siphon valve adjustment, and overflow level calibration.',
    image: '/assets/real-flush-tank.jpg'
  },
  {
    id: 'plumb-flush-plate',
    name: 'Flush Plate Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Concealed cistern actuator plate calibration, pneumatic rod engagement, and front trim plate click-fit mounting.',
    image: '/assets/real-flush-tank.jpg'
  },
  {
    id: 'plumb-jet-spray',
    name: 'Jet Spray Installation',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Toilet seat-mounted bidet jet nozzle positioning, internal angle cock connection, and spray pressure adjustment.',
    image: '/assets/real-health-faucet.jpg'
  },
  {
    id: 'plumb-toilet-accessories',
    name: 'Toilet Accessories Fitting',
    category: 'Toilet Final Fitting',
    serviceType: 'plumbing',
    startingPrice: 1500,
    priceFormatted: '₹1,500',
    unit: 'starting price',
    description: 'Precision drilling and mounting of towel rod, soap dish, toilet paper holder, robe hook, and glass shelf set.',
    image: '/assets/real-western-wc.jpg'
  },
  {
    id: 'plumb-kitchen-sink',
    name: 'Kitchen Sink Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Stainless steel or quartz sink mounting into granite countertop, silicone water-tight sealing, and bracket anchoring.',
    image: '/assets/real-kitchen-sink.jpg'
  },
  {
    id: 'plumb-sink-mixer',
    name: 'Kitchen Sink Mixer Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Table-mounted or wall-mounted 360-degree swivel spout sink mixer installation with hot and cold braided connections.',
    image: '/assets/real-kitchen-mixer.jpg'
  },
  {
    id: 'plumb-sink-cock',
    name: 'Sink Cock Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 600,
    priceFormatted: '₹600',
    unit: 'starting price',
    description: 'Single-lever swan neck or bib-type kitchen tap installation with Teflon seating and aerator flow check.',
    image: '/assets/real-kitchen-mixer.jpg'
  },
  {
    id: 'plumb-bottle-trap',
    name: 'Bottle Trap Installation',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Odor-sealed brass or PVC bottle trap assembly connecting sink/basin waste coupling to drainage wall outlet.',
    image: '/assets/real-bottle-trap.jpg'
  },
  {
    id: 'plumb-kitchen-drain',
    name: 'Kitchen Drain Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 1000,
    priceFormatted: '₹1,000',
    unit: 'starting price',
    description: 'Rigid 40mm/50mm PVC waste line routing from sink waste bowl into floor drain or kitchen vertical stack.',
    image: '/assets/real-kitchen-sink.jpg'
  },
  {
    id: 'plumb-ro-conn',
    name: 'RO Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Feed-water diverter valve tapping from inlet line, 1/4-inch push-fit tubing, and drain line clamp hookup for RO purifier.',
    image: '/assets/real-ro-install.jpg'
  },
  {
    id: 'plumb-washing-conn',
    name: 'Washing Machine Connection',
    category: 'Kitchen Plumbing',
    serviceType: 'plumbing',
    startingPrice: 800,
    priceFormatted: '₹800',
    unit: 'starting price',
    description: 'Dedicated washing machine tap bib installation, inlet pressure hose coupling, and drain pipe trap insertion.',
    image: '/assets/real-washing-machine.jpg'
  },
  {
    id: 'plumb-cpvc-concealed-work',
    name: 'CPVC Concealed Bathroom Work',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 9000,
    priceFormatted: '₹9,000',
    unit: 'starting price',
    description: 'Wall groove chasing, CPVC SDR 11 pipe cutting, solvent welding, clamping, and complete mortar plastering.',
    image: '/assets/real-bathroom-concealed.jpg'
  },
  {
    id: 'plumb-cpvc-kitchen',
    name: 'CPVC Kitchen Pipeline',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 4000,
    priceFormatted: '₹4,000',
    unit: 'starting price',
    description: 'Dedicated cold and hot water line routing for kitchen sink, geyser point, and water purifier supply.',
    image: '/assets/real-bathroom-concealed.jpg'
  },
  {
    id: 'plumb-cpvc-main-supply',
    name: 'CPVC Main Supply Line',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 150,
    priceFormatted: '₹150',
    unit: 'Running Ft.',
    description: 'High-capacity main header line laying (1-inch to 1.5-inch CPVC) from terrace tank down to flat manifold valves.',
    image: '/assets/real-pressure-test.jpg'
  },
  {
    id: 'plumb-cpvc-hot-water',
    name: 'CPVC Hot Water Line',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 150,
    priceFormatted: '₹150',
    unit: 'Running Ft.',
    description: 'Thermal-expansion grade CPVC hot water pipeline routing from geyser outlet to shower and basin mixers.',
    image: '/assets/real-bathroom-concealed.jpg'
  },
  {
    id: 'plumb-water-tank-conn',
    name: 'Water Tank Connection',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 2000,
    priceFormatted: '₹2,000',
    unit: 'starting price',
    description: 'Tank nipple fitting, ball valve installation, air-release vent pipe, overflow line, and bottom washout drain setup.',
    image: '/assets/real-water-tank.jpg'
  },
  {
    id: 'plumb-motor-pipeline',
    name: 'Motor Pipeline Connection',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 2500,
    priceFormatted: '₹2,500',
    unit: 'starting price',
    description: 'Suction and delivery line connection for submersible or mono-block booster pump with non-return valve (NRV).',
    image: '/assets/real-water-pump.jpg'
  },
  {
    id: 'plumb-valve-install',
    name: 'Valve Installation',
    category: 'CPVC Concealed & Water Supply',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Full-bore brass or CPVC ball valve installation for branch isolation, maintenance shutoff, and flow control.',
    image: '/assets/real-brass-valve.jpg'
  },
  {
    id: 'plumb-drainage-110mm',
    name: '110mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 100,
    priceFormatted: '₹100',
    unit: 'Running Ft.',
    description: 'Heavy-duty 110mm SWR PVC soil waste pipe laying with rubber ring socket joints and galvanized wall bracket clamping.',
    image: '/assets/real-pvc-drainage.jpg'
  },
  {
    id: 'plumb-drainage-75mm',
    name: '75mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 80,
    priceFormatted: '₹80',
    unit: 'Running Ft.',
    description: '75mm PVC waste water drainage pipe laying for bathroom floor wastes, wash basins, and kitchen sink stacks.',
    image: '/assets/real-pvc-drainage.jpg'
  },
  {
    id: 'plumb-drainage-50mm',
    name: '50mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 60,
    priceFormatted: '₹60',
    unit: 'Running Ft.',
    description: '50mm PVC secondary branch pipe routing for sink drains, bathtub outlets, and washing machine waste points.',
    image: '/assets/real-pvc-drainage.jpg'
  },
  {
    id: 'plumb-drainage-40mm',
    name: '40mm PVC Drainage',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 50,
    priceFormatted: '₹50',
    unit: 'Running Ft.',
    description: '40mm compact PVC waste pipe connection for countertop wash basin wastes and air conditioner condensate drains.',
    image: '/assets/real-pvc-drainage.jpg'
  },
  {
    id: 'plumb-floor-trap',
    name: 'Floor Trap Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Multi-inlet floor trap installation with water-seal barrier to prevent sewer gases and pest entry into bathrooms.',
    image: '/assets/real-floor-trap.jpg'
  },
  {
    id: 'plumb-nahani-trap',
    name: 'Nahani Trap Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Self-cleansing deep water-seal nahani trap embedding with stainless steel grating for shower and bathroom floors.',
    image: '/assets/real-floor-trap.jpg'
  },
  {
    id: 'plumb-basin-waste',
    name: 'Basin Waste Connection',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 500,
    priceFormatted: '₹500',
    unit: 'starting price',
    description: 'Pop-up or click-clack brass waste coupling mounting into basin, washer sealing, and PVC flexible extension connection.',
    image: '/assets/real-wash-basin.jpg'
  },
  {
    id: 'plumb-rainwater-pipe',
    name: 'Rainwater Pipe Installation',
    category: 'PVC Drainage Work',
    serviceType: 'plumbing',
    startingPrice: 80,
    priceFormatted: '₹80',
    unit: 'Running Ft.',
    description: 'UV-resistant PVC rainwater downspout installation with leaf guards, balloon grates, and secure masonry holdfasts.',
    image: '/assets/real-rainwater-pipe.jpg'
  },
  {
    id: 'plumb-pkg-bathroom',
    name: 'Complete Bathroom Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 15000,
    priceFormatted: '₹15,000',
    unit: 'starting price',
    description: 'Turnkey bathroom plumbing overhaul including CPVC hot-cold lines, drainage lines, diverter, WC, basin, and all fittings.',
    image: '/assets/real-bathroom-premium.jpg'
  },
  {
    id: 'plumb-pkg-toilet',
    name: 'Complete Toilet Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 8000,
    priceFormatted: '₹8,000',
    unit: 'starting price',
    description: 'Complete toilet pipeline installation including Western/Indian commode mounting, cistern connection, and jet spray line.',
    image: '/assets/real-indian-wc.jpg'
  },
  {
    id: 'plumb-pkg-kitchen',
    name: 'Complete Kitchen Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 7000,
    priceFormatted: '₹7,000',
    unit: 'starting price',
    description: 'Comprehensive kitchen plumbing: sink fitting, hot-cold mixer piping, RO supply line, and grease-resistant waste line.',
    image: '/assets/real-kitchen-sink.jpg'
  },
  {
    id: 'plumb-pkg-2bhk',
    name: 'Complete 2 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 45000,
    priceFormatted: '₹45,000',
    unit: 'starting price',
    description: 'End-to-end 2 BHK flat plumbing: 2 bathrooms, 1 kitchen, balcony washing points, main line header, and pressure testing.',
    image: '/assets/real-flat-plumbing.jpg'
  },
  {
    id: 'plumb-pkg-3bhk',
    name: 'Complete 3 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 60000,
    priceFormatted: '₹60,000',
    unit: 'starting price',
    description: 'Turnkey 3 BHK plumbing execution: 3 full bathrooms, modular kitchen line, utility balcony, and individual isolation valves.',
    image: '/assets/real-flat-plumbing.jpg'
  },
  {
    id: 'plumb-pkg-4bhk',
    name: 'Complete 4 BHK Plumbing',
    category: 'Complete Flat Plumbing Package',
    serviceType: 'plumbing',
    startingPrice: 80000,
    priceFormatted: '₹80,000',
    unit: 'starting price',
    description: 'Complete luxury 4 BHK plumbing contracting: 4 bathrooms, powder room, kitchen, servant toilet, and dual terrace lines.',
    image: '/assets/real-flat-plumbing.jpg'
  }
];

export const plumbingServicesList = all77Services.filter((s) => s.serviceType === 'plumbing');
