import './App.css';
import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

const MOCK_USERNAME = 'citizen';
const MOCK_PASSWORD = 'connect123';

const awarenessIssues = [
  {
    id: 1,
    title: 'Stagnant Water Near Homes',
    category: 'Public Health',
    authority: 'Local Municipal Health Department',
    isViolation: true,
    rights: 'You have the right to a safe and hygienic living environment.',
    duties:
      'Report persistent stagnant water and avoid dumping waste that blocks drains.',
    explanation:
      'Stagnant water can breed mosquitoes and lead to diseases like dengue or malaria. It becomes a civic violation when it is left unattended in shared or public spaces.',
    citizenSteps: [
      'Politely inform your housing association or street committee, if any.',
      'Document the location with photos (without posting to social media for blame).',
      'Report to the municipal health or sanitation department through official channels.'
    ]
  },
  {
    id: 2,
    title: 'Overflowing Garbage Bins',
    category: 'Sanitation',
    authority: 'City Sanitation / Solid Waste Management Department',
    isViolation: true,
    rights: 'You have the right to timely collection and safe disposal of waste.',
    duties:
      'Segregate waste at source and avoid littering around bins or on streets.',
    explanation:
      'Occasional fullness is normal, but prolonged overflowing garbage in public areas is a civic violation, especially when complaints have been ignored.',
    citizenSteps: [
      'Check if the bin is due for collection before reporting.',
      'Coordinate with neighbors so complaints are consolidated, not duplicated.',
      'Use the official city helpline/app or email, instead of online shaming.'
    ]
  },
  {
    id: 3,
    title: 'Potholes on Main Roads',
    category: 'Road Safety',
    authority: 'Public Works Department / Roads and Highways',
    isViolation: true,
    rights: 'You have the right to reasonably safe public roads.',
    duties:
      'Drive responsibly around damaged stretches and avoid reckless behavior.',
    explanation:
      'Potholes that endanger regular traffic, especially on main roads and school routes, qualify as civic issues, not just inconvenience.',
    citizenSteps: [
      'Mark the location clearly in your report with nearby landmarks.',
      'Mention if there have been accidents or near-misses without naming individuals.',
      'Encourage others affected to upvote / support the same issue instead of filing duplicates.'
    ]
  },
  {
    id: 4,
    title: 'Noise from Neighborhood Events',
    category: 'Community & Noise',
    authority: 'Local Police / Civic Noise Control Cell',
    isViolation: false,
    rights: 'You have the right to peace after legally mandated quiet hours.',
    duties:
      'Be tolerant of reasonable, time-bound community events that follow guidelines.',
    explanation:
      'Not every loud event is a violation. It becomes one when it crosses time limits, decibel limits, or ignores local permissions.',
    citizenSteps: [
      'First, speak calmly with event organizers if you feel safe doing so.',
      'If the event persists beyond allowed hours, call the non-emergency helpline.',
      'Avoid recording and circulating videos that can target individuals.'
    ]
  }
];

const mockIssues = [
  {
    id: 101,
    title: 'Major potholes near central bus stop',
    category: 'Road Safety',
    location: 'Old Market Road – Central Bus Stop stretch',
    upvotes: 132,
    urgency: 'High',
    severity: 'Critical',
    ageDays: 18,
    gist: 'Severe road surface damage on a high-traffic stretch near the central bus stop, causing vehicle damage and commute delays.',
    whoIsAffected: 'Bus commuters, motorists, cyclists, and pedestrians using the stop.',
    department: 'Public Works Department / Roads and Highways'
  },
  {
    id: 102,
    title: 'Overflowing garbage near community hall',
    category: 'Sanitation',
    location: 'Ward 14, Community Hall Lane',
    upvotes: 85,
    urgency: 'Medium',
    severity: 'High',
    ageDays: 7,
    gist: 'Bins repeatedly overflow before collection, leading to odor and pest risk in a busy community area.',
    whoIsAffected: 'Residents, visitors to the community hall, and nearby shopkeepers.',
    department: 'City Sanitation / Solid Waste Management Department'
  },
  {
    id: 103,
    title: 'Non-functional streetlights on canal road',
    category: 'Public Safety',
    location: 'Canal Road, Block C',
    upvotes: 64,
    urgency: 'High',
    severity: 'High',
    ageDays: 3,
    gist: 'Multiple streetlights out along the canal road, reducing visibility and safety after dark.',
    whoIsAffected: 'Evening commuters, residents, and pedestrians on Canal Road.',
    department: 'Municipal Lighting Department'
  },
  {
    id: 104,
    title: 'Damaged park bench in children’s play area',
    category: 'Parks & Recreation',
    location: 'Greenview Park, North Corner',
    upvotes: 9,
    urgency: 'Low',
    severity: 'Low',
    ageDays: 22,
    gist: 'Broken bench and worn play-area surfaces in the children\'s section, with minor injury risk if left unfixed.',
    whoIsAffected: 'Children, parents, and caregivers using Greenview Park.',
    department: 'Parks & Recreation Department'
  }
];

// Keep the homepage USP 2 feed as-is (4 issues), but power the Top 10 view from a larger mock set.
const homePrioritizationIssues = mockIssues;

const communityIssuesAll = [
  ...mockIssues,
  {
    id: 105,
    title: 'Broken pedestrian signal at main junction',
    category: 'Road Safety',
    location: 'Clocktower Junction',
    upvotes: 156,
    urgency: 'High',
    severity: 'Critical',
    ageDays: 11,
    gist: 'Traffic signal for pedestrians at a busy junction is out, increasing crossing risk and congestion.',
    whoIsAffected: 'Pedestrians, schoolchildren, and drivers at Clocktower Junction.',
    department: 'Traffic Police / Public Works Department'
  },
  {
    id: 106,
    title: 'Unsafe stray wiring near bus shelter',
    category: 'Public Safety',
    location: 'Central Bus Stop – Shelter Pole',
    upvotes: 141,
    urgency: 'High',
    severity: 'Critical',
    ageDays: 6,
    gist: 'Exposed or hanging electrical wiring at the bus shelter poses shock and fire risk, especially in rain.',
    whoIsAffected: 'Bus commuters, shelter users, and nearby vendors.',
    department: 'Electricity Board / Municipal Safety Cell'
  },
  {
    id: 107,
    title: 'Repeated waterlogging at clinic entrance',
    category: 'Public Health',
    location: 'Ward Clinic – South Entrance',
    upvotes: 118,
    urgency: 'High',
    severity: 'High',
    ageDays: 14,
    gist: 'Entrance to the ward clinic floods after moderate rain, blocking access for patients and staff.',
    whoIsAffected: 'Patients, clinic staff, and visitors to the ward clinic.',
    department: 'Municipal Drainage / Health Department'
  },
  {
    id: 108,
    title: 'Blocked storm drain causing repeated pooling',
    category: 'Water & Drainage',
    location: 'Old Market Road – Near Bakery Corner',
    upvotes: 104,
    urgency: 'High',
    severity: 'High',
    ageDays: 24,
    gist: 'Storm drain remains blocked; water pools after every rain and affects market access and hygiene.',
    whoIsAffected: 'Shopkeepers, market visitors, and residents on Old Market Road.',
    department: 'Municipal Drainage / Stormwater Cell'
  },
  {
    id: 109,
    title: 'Garbage dumping spot growing near canal bridge',
    category: 'Sanitation',
    location: 'Canal Bridge – East Side',
    upvotes: 97,
    urgency: 'Medium',
    severity: 'High',
    ageDays: 20,
    gist: 'Unofficial dumping has grown into a persistent spot near the canal bridge, with odor and pest issues.',
    whoIsAffected: 'Residents near the bridge, canal-side walkers, and local businesses.',
    department: 'City Sanitation / Ward Office'
  },
  {
    id: 110,
    title: 'Damaged footpath causing slips for elderly walkers',
    category: 'Civic Order',
    location: 'Temple Street – Footpath stretch',
    upvotes: 66,
    urgency: 'Medium',
    severity: 'High',
    ageDays: 16,
    gist: 'Uneven and broken footpath surface on Temple Street has caused slips; elderly and disabled are most at risk.',
    whoIsAffected: 'Elderly residents, pedestrians with mobility aids, and daily walkers on Temple Street.',
    department: 'Public Works Department / Ward Office'
  },
  {
    id: 111,
    title: 'Streetlight blackout on residential lane',
    category: 'Public Safety',
    location: 'Rosewood Lane, Block B',
    upvotes: 52,
    urgency: 'Medium',
    severity: 'Medium',
    ageDays: 5,
    gist: 'Several streetlights are out on Rosewood Lane, making the stretch dark and less safe at night.',
    whoIsAffected: 'Residents of Rosewood Lane, evening commuters, and delivery workers.',
    department: 'Municipal Lighting Department'
  }
];

// Extended awareness catalogue (20 items) for a dedicated, 2-column grid page.
const extendedAwarenessIssues = [
  ...awarenessIssues,
  {
    id: 5,
    title: 'Open Manholes on Walking Routes',
    category: 'Public Safety',
    authority: 'Public Works Department / Municipal Safety Cell',
    isViolation: true,
    rights: 'You have the right to safe, navigable public walkways.',
    duties: 'Avoid unsafe shortcuts and report exact locations without confrontation.',
    explanation:
      'Open or poorly covered manholes pose serious risk for pedestrians, especially at night and during rains.',
    civicImpact:
      'Falls and injuries, increased fear of walking after dark, and avoidable emergency response burden.',
    violationCriteria:
      'Qualifies as a violation when covers are missing/unsafe for a sustained period, especially on regular routes.',
    citizenSteps: [
      'Keep a safe distance and warn others calmly (especially children).',
      'Note the nearest landmark/pole number and take a photo of the hazard (no faces).',
      'Report through the ward office/PWD channel and request temporary barricading if needed.'
    ],
    stats: { complaintsShare: 14, resolutionRate: 62, severityIndex: 78 }
  },
  {
    id: 6,
    title: 'Blocked Storm Drains Before Rainy Season',
    category: 'Water & Drainage',
    authority: 'Municipal Drainage / Stormwater Cell',
    isViolation: true,
    rights: 'You have the right to basic flood-prevention upkeep in public areas.',
    duties: 'Do not dump debris into drains; keep frontage clear where possible.',
    explanation:
      'Blocked drains increase flood risk and can cause property damage and health hazards during heavy rainfall.',
    civicImpact:
      'Localized flooding, property loss, disruption to schools/clinics, and higher vector-borne disease risk.',
    violationCriteria:
      'A violation when repeated blockages are ignored despite clear risk or documented complaints.',
    citizenSteps: [
      'Check if the blockage is recurring (pattern) rather than one-off debris.',
      'Report with location markers and photos of the drain opening.',
      'Coordinate a consolidated complaint to avoid duplicates and speed escalation.'
    ],
    stats: { complaintsShare: 19, resolutionRate: 55, severityIndex: 72 }
  },
  {
    id: 7,
    title: 'Unsafe Speeding Near School Gate',
    category: 'Road Safety',
    authority: 'Traffic Police / Road Safety Cell',
    isViolation: true,
    rights: 'Children have the right to safe access to public roads.',
    duties: 'Follow speed limits and respect crossings near schools.',
    explanation:
      'Repeated speeding near schools elevates accident risk and warrants preventive enforcement measures.',
    civicImpact:
      'Higher accident probability during arrival/dismissal hours and reduced perceived safety for caregivers.',
    violationCriteria:
      'A violation when speeding is persistent near marked school zones or after repeated warnings/requests.',
    citizenSteps: [
      'Log time windows when speeding is frequent (e.g., 7:30–8:30am).',
      'Request signage, crossings, and calming measures through official channels.',
      'Coordinate with the school PTA for a factual, consolidated request.'
    ],
    stats: { complaintsShare: 11, resolutionRate: 48, severityIndex: 85 }
  },
  {
    id: 8,
    title: 'Irregular Water Supply Schedule',
    category: 'Water & Supply',
    authority: 'Water Supply Board / Municipal Water Department',
    isViolation: false,
    rights: 'You have the right to transparent supply schedules where applicable.',
    duties: 'Use water responsibly and avoid illegal connections.',
    explanation:
      'Not every supply variation is a violation, but lack of schedule clarity and prolonged disruption is a civic concern.',
    civicImpact:
      'Household stress, lost work time, increased reliance on unsafe storage, and inequality for vulnerable households.',
    violationCriteria:
      'Becomes a violation when service remains unreliable beyond stated schedules without notice or redress mechanisms.',
    citizenSteps: [
      'Maintain a simple log of days/timings to report a clear pattern.',
      'Check official notices before escalating (if your city provides them).',
      'Report as a recurring disruption and request schedule transparency.'
    ],
    stats: { complaintsShare: 16, resolutionRate: 51, severityIndex: 66 }
  },
  {
    id: 9,
    title: 'Uncollected Construction Debris on Roadside',
    category: 'Sanitation',
    authority: 'City Sanitation / Ward Office',
    isViolation: true,
    rights: 'You have the right to unobstructed and safe public walkways.',
    duties: 'Do not dispose construction waste on public land.',
    explanation:
      'Construction debris obstructs pedestrians and can cause accidents and dust-related health impacts.',
    civicImpact:
      'Blocked walkways, increased respiratory discomfort due to dust, and higher risk for elderly/children.',
    violationCriteria:
      'A violation when debris remains for prolonged periods and creates hazards on public land.',
    citizenSteps: [
      'Report location and extent (short, factual).',
      'Avoid naming individuals; focus on site and hazard.',
      'Request removal and temporary barriers if the area is actively dangerous.'
    ],
    stats: { complaintsShare: 9, resolutionRate: 64, severityIndex: 58 }
  },
  {
    id: 10,
    title: 'Illegal Burning of Waste (Smoke/Health Hazard)',
    category: 'Public Health',
    authority: 'Municipal Sanitation / Pollution Control Cell',
    isViolation: true,
    rights: 'You have the right to breathable air in shared public spaces.',
    duties: 'Do not burn waste; segregate and dispose responsibly.',
    explanation:
      'Waste burning produces harmful smoke and is typically prohibited under local environmental rules.',
    civicImpact:
      'Respiratory irritation, worsened asthma outcomes, and reduced livability near hotspots.',
    violationCriteria:
      'A violation when waste burning occurs repeatedly or is carried out by service contractors/organized dumping points.',
    citizenSteps: [
      'Report time + exact location (burning often happens at specific hours).',
      'Document smoke source area (avoid filming individuals).',
      'Request improved collection frequency if burning is linked to overflow.'
    ],
    stats: { complaintsShare: 7, resolutionRate: 43, severityIndex: 74 }
  },
  {
    id: 11,
    title: 'Dangerous Stray Electrical Wires on Street Poles',
    category: 'Public Safety',
    authority: 'Electricity Board / Municipal Safety Cell',
    isViolation: true,
    rights: 'You have the right to safe public electrical infrastructure.',
    duties: 'Do not touch wires; keep children away and report urgently.',
    explanation:
      'Loose wires can cause shocks, fires, and outages—particularly during rain or wind.',
    civicImpact:
      'Immediate injury/fire risk, public fear, and repeated outages that affect businesses and safety.',
    violationCriteria:
      'A violation when hazardous wiring is left unresolved, especially near public transit stops and markets.',
    citizenSteps: [
      'Keep distance; do not attempt DIY fixes.',
      'Report pole number/landmark and urgency.',
      'Ask for temporary cordoning until the repair crew arrives.'
    ],
    stats: { complaintsShare: 6, resolutionRate: 71, severityIndex: 88 }
  },
  {
    id: 12,
    title: 'Poorly Lit Pedestrian Crossing at Night',
    category: 'Public Lighting',
    authority: 'Municipal Lighting Department',
    isViolation: true,
    rights: 'You have the right to reasonably safe crossings.',
    duties: 'Follow safe crossing norms and use reflective gear when possible.',
    explanation:
      'Insufficient lighting at crossings increases accident risk for pedestrians and drivers alike.',
    civicImpact:
      'Higher near-miss rates, reduced walkability, and poorer night-time mobility for vulnerable groups.',
    violationCriteria:
      'A violation when lighting failures persist on high-traffic crossings or after documented complaints.',
    citizenSteps: [
      'Report crossing name/nearest junction.',
      'Mention peak usage hours (e.g., evening commute).',
      'Encourage consolidated reporting for faster attention.'
    ],
    stats: { complaintsShare: 8, resolutionRate: 67, severityIndex: 69 }
  },
  {
    id: 13,
    title: 'Broken Playground Equipment (Injury Risk)',
    category: 'Parks & Recreation',
    authority: 'Parks & Recreation Department',
    isViolation: true,
    rights: 'Children have the right to safe public play spaces.',
    duties: 'Do not use damaged equipment; report promptly.',
    explanation:
      'Damaged play equipment can cause preventable injuries and should be repaired or cordoned quickly.',
    civicImpact:
      'Injury risk, reduced healthy recreation, and lower perceived safety of public spaces.',
    violationCriteria:
      'A violation when hazardous equipment is not repaired or cordoned within a reasonable timeframe.',
    citizenSteps: [
      'Report the specific equipment and visible damage type.',
      'Request temporary barricading if repair will take time.',
      'Follow up through ward/parks contacts.'
    ],
    stats: { complaintsShare: 5, resolutionRate: 59, severityIndex: 61 }
  },
  {
    id: 14,
    title: 'Standing Water on Footpaths After Minor Rains',
    category: 'Water & Drainage',
    authority: 'Municipal Drainage / Ward Office',
    isViolation: true,
    rights: 'You have the right to passable public walkways.',
    duties: 'Avoid dumping waste that worsens blockages.',
    explanation:
      'Repeated pooling indicates drainage maintenance or design issues, not just weather.',
    civicImpact:
      'Slips, mosquito breeding, and reduced mobility—especially for children and elderly walkers.',
    violationCriteria:
      'A violation when repeated pooling is ignored despite recurring complaints and clear public risk.',
    citizenSteps: [
      'Log frequency (e.g., after every rainfall) for stronger reporting.',
      'Share photos of the same spot over time (no people).',
      'Request drain cleaning or slope correction assessment.'
    ],
    stats: { complaintsShare: 13, resolutionRate: 53, severityIndex: 63 }
  },
  {
    id: 15,
    title: 'Unclear Garbage Collection Timings (Missed Pickups)',
    category: 'Sanitation',
    authority: 'City Sanitation / Solid Waste Department',
    isViolation: false,
    rights: 'You have the right to reliable civic services where scheduled.',
    duties: 'Put waste out at the correct time; segregate properly.',
    explanation:
      'Missed pickups often result from schedule mismatch; clarity and schedule adherence reduces overflow.',
    civicImpact:
      'Overflow and odor, increased pests, and unfair burden on specific lanes/buildings.',
    violationCriteria:
      'Becomes a violation if a known route repeatedly fails without notice or remedy, leading to prolonged overflow.',
    citizenSteps: [
      'Confirm if your street is on a revised route schedule.',
      'Coordinate with neighbors to report patterns.',
      'Request written timing updates via official channels.'
    ],
    stats: { complaintsShare: 10, resolutionRate: 69, severityIndex: 54 }
  },
  {
    id: 16,
    title: 'Public Toilet Maintenance Concerns',
    category: 'Public Health',
    authority: 'Municipal Sanitation / Facilities Department',
    isViolation: true,
    rights: 'You have the right to hygienic public facilities.',
    duties: 'Use facilities responsibly and report damage early.',
    explanation:
      'Poor maintenance can create health hazards and reduce safe access for vulnerable groups.',
    civicImpact:
      'Health risk, reduced dignity and access, and increased public defecation risk in some areas.',
    violationCriteria:
      'A violation when facilities are unusable for prolonged periods or basic cleaning/water provision is absent.',
    citizenSteps: [
      'Report facility location and specific issues (water, cleanliness, damage).',
      'Avoid shaming users; focus on maintenance systems.',
      'Follow up with ward sanitation contacts using reference numbers.'
    ],
    stats: { complaintsShare: 6, resolutionRate: 46, severityIndex: 70 }
  },
  {
    id: 17,
    title: 'Footpath Encroachment Affecting Accessibility',
    category: 'Civic Order',
    authority: 'Ward Office / Municipal Enforcement',
    isViolation: false,
    rights: 'You have the right to accessible public footpaths.',
    duties: 'Balance empathy with accessibility; avoid confrontation.',
    explanation:
      'Encroachment affects walkability; structured solutions (zoning/slots) work better than confrontations.',
    civicImpact:
      'Reduced mobility for wheelchairs/strollers and greater pedestrian conflict near markets and junctions.',
    violationCriteria:
      'A violation when encroachment blocks emergency access or creates repeated safety hazards on high-use paths.',
    citizenSteps: [
      'Identify choke-points causing safety/access issues.',
      'Request designated vending zones via the ward office.',
      'Propose time-bound arrangements rather than blanket removal.'
    ],
    stats: { complaintsShare: 4, resolutionRate: 38, severityIndex: 52 }
  },
  {
    id: 18,
    title: 'Hazardous Unmarked Road Repair Patch',
    category: 'Road Safety',
    authority: 'Public Works Department',
    isViolation: true,
    rights: 'You have the right to safely navigable public roads.',
    duties: 'Drive cautiously near work zones and report unsafe patches.',
    explanation:
      'Unmarked patches, trenches, or loose gravel can cause skids and accidents—basic signage is essential.',
    civicImpact:
      'Higher crash probability, vehicle damage, and avoidable emergency response during peak commute hours.',
    violationCriteria:
      'A violation when repairs create hazards without signage or when dangerous patches remain unaddressed.',
    citizenSteps: [
      'Report exact stretch and hazard type (gravel/trench/uneven surface).',
      'Request temporary warning signage as immediate mitigation.',
      'Encourage affected commuters to support the same report.'
    ],
    stats: { complaintsShare: 8, resolutionRate: 57, severityIndex: 80 }
  },
  {
    id: 19,
    title: 'Broken Public Water Tap (Leak/Waste)',
    category: 'Public Utilities',
    authority: 'Water Supply Board / Ward Office',
    isViolation: true,
    rights: 'You have the right to functional basic public utilities.',
    duties: 'Prevent misuse and report leaks early.',
    explanation:
      'Leaks waste water and can create pooling, increasing slip risk and hygiene concerns.',
    civicImpact:
      'Water wastage, slippery surfaces, and secondary drainage problems in crowded lanes.',
    violationCriteria:
      'A violation when leaks continue after reporting and create persistent hazard or wastage.',
    citizenSteps: [
      'Report with tap location and nearest landmark.',
      'Mention leak severity (steady drip vs. flow).',
      'Follow up using the complaint reference number.'
    ],
    stats: { complaintsShare: 3, resolutionRate: 74, severityIndex: 45 }
  },
  {
    id: 20,
    title: 'Stray Animal Safety Concerns Near Markets',
    category: 'Public Health',
    authority: 'Municipal Animal Care / Health Department',
    isViolation: false,
    rights: 'You have the right to safe public spaces.',
    duties: 'Avoid harm; support humane, lawful management.',
    explanation:
      'Safety concerns should be handled through humane municipal mechanisms and community awareness, not vigilantism.',
    civicImpact:
      'Injury risk in crowded areas and increased fear for children/elderly, especially during peak market hours.',
    violationCriteria:
      'Becomes a violation when authorities ignore documented hotspots requiring humane intervention and safety measures.',
    citizenSteps: [
      'Report hotspots and peak timings (e.g., market closing hours).',
      'Request humane interventions and community awareness measures.',
      'Avoid panic posts; rely on official guidance and factual reporting.'
    ],
    stats: { complaintsShare: 2, resolutionRate: 41, severityIndex: 49 }
  }
].slice(0, 20);

function PieChart({ segments, centerLabel }) {
  const total = segments.reduce((sum, seg) => sum + seg.value, 0) || 1;
  let acc = 0;
  const stops = segments.map((seg) => {
    const start = (acc / total) * 360;
    acc += seg.value;
    const end = (acc / total) * 360;
    return `${seg.color} ${start.toFixed(2)}deg ${end.toFixed(2)}deg`;
  });

  return (
    <div className="cc-pie-wrap" aria-label="Issue data pie chart">
      <div
        className="cc-pie"
        style={{ background: `conic-gradient(${stops.join(', ')})` }}
      >
        <div className="cc-pie-center">
          <div className="cc-pie-center-label">{centerLabel}</div>
        </div>
      </div>
      <div className="cc-pie-legend" aria-label="Chart legend">
        {segments.map((seg) => (
          <div key={seg.label} className="cc-legend-row">
            <span className="cc-legend-swatch" style={{ background: seg.color }} />
            <span className="cc-legend-text">
              {seg.label}: <strong>{seg.value}%</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getIssueInsights(issue) {
  const byId = {
    104: {
      gainingSupport:
        'High parent engagement reported around children’s safety and accessibility.',
      impact:
        'Damaged seating and play-area wear can lead to avoidable injuries and reduced park usage.',
      severity: 'Safety risk level: Moderate.',
      waiting:
        '22 days pending suggests low administrative priority despite clear visibility.',
      data:
        'Public recreation spaces show rising support when issues affect children and caregivers.'
    },
    101: {
      gainingSupport: 'Affects high daily commuter traffic near a transport hub.',
      impact:
        'Road damage increases accident risk and disrupts public transport reliability.',
      severity: 'Severity: Critical.',
      waiting: 'Waiting time reflects delayed infrastructure response.',
      data:
        '132 supporting indicates structural transport concern, not a one-off inconvenience.'
    },
    102: {
      gainingSupport:
        'Overflow impacts many households using the same lane and becomes immediately visible.',
      impact:
        'Hygiene risks increase (pests/odor) and shared space quality drops.',
      severity: 'Severity: High.',
      waiting:
        '7 days pending indicates service inconsistency rather than a single missed pickup.',
      data:
        'Support tends to rise quickly when sanitation issues persist beyond the expected schedule.'
    },
    103: {
      gainingSupport:
        'Night-time safety concerns drive fast collective support for lighting failures.',
      impact:
        'Reduced visibility increases risk of theft, falls, and traffic incidents.',
      severity: 'Severity: High.',
      waiting:
        '3 days pending can still be significant if the street is a regular evening corridor.',
      data:
        'Lighting issues often gain support when multiple households share the same dark stretch.'
    }
  };

  if (byId[issue.id]) {
    return byId[issue.id];
  }

  return {
    gainingSupport:
      'Support is rising as more residents recognize shared daily impact.',
    impact:
      'This issue affects public safety, access, or basic service reliability in a shared environment.',
    severity: `Severity: ${issue.severity} (interpreted with exposure and vulnerability of affected groups).`,
    waiting: `${issue.ageDays} days pending suggests the need for clearer escalation and prioritization.`,
    data: `${issue.upvotes} supporting indicates community-level relevance, not an isolated complaint.`
  };
}

const appreciationEntries = [
  {
    id: 'a1',
    name: 'Anita Desai',
    role: 'Ward Officer – Sanitation',
    note: 'Coordinated weekend cleanup drives and ensured bins were cleared on time.'
  },
  {
    id: 'a2',
    name: 'Ravi Kumar',
    role: 'Road Safety Engineer – Public Works',
    note: 'Fast-tracked temporary road plates over deep potholes near the transport hub.'
  },
  {
    id: 'a3',
    name: 'Leena Fernandes',
    role: 'Community Liaison – Parks & Recreation',
    note: 'Organized safe lighting checks across neighborhood parks with local volunteers.'
  }
];

const mockDashboard = {
  totalIssues: 486,
  resolvedIssues: 321,
  avgResolutionDays: 9.4,
  commonCategories: [
    { label: 'Road Safety', value: 32 },
    { label: 'Sanitation', value: 27 },
    { label: 'Public Lighting', value: 18 },
    { label: 'Water & Drainage', value: 14 },
    { label: 'Parks & Public Spaces', value: 9 }
  ],
  frequentAreas: [
    { area: 'Old Town Ward', count: 87 },
    { area: 'Riverbank Zone', count: 64 },
    { area: 'Transport Hub Sector', count: 51 },
    { area: 'Outer Ring Blocks', count: 39 }
  ]
};

const actionSuggestions = {
  'Road Safety': {
    safety: [
      'Slow down near damaged stretches and maintain safe distance from other vehicles.',
      'Avoid sudden swerves that can surprise drivers behind you.'
    ],
    awareness: [
      'Inform regular commuters about the risky patch through responsible channels.',
      'Encourage local businesses nearby to keep a basic warning sign until repairs.'
    ],
    cooperation: [
      'Coordinate with resident groups to send a consolidated, factual complaint.',
      'Share resolution updates once repairs are done, so others know action was taken.'
    ]
  },
  Sanitation: {
    safety: [
      'Keep children away from overflowing or open garbage points.',
      'Wear a mask if bad odor or flies are excessive near your route.'
    ],
    awareness: [
      'Gently remind neighbors about segregation and proper timings for waste handover.',
      'Share verified civic guidelines on waste management in community groups.'
    ],
    cooperation: [
      'Nominate a building or lane representative to track collection schedules.',
      'Avoid blaming individuals publicly; keep focus on systems and solutions.'
    ]
  },
  'Public Lighting': {
    safety: [
      'Prefer well-lit alternative routes at night when possible.',
      'Walk or commute in groups instead of alone in poorly lit areas.'
    ],
    awareness: [
      'Note down the pole numbers or landmarks to report accurately.',
      'Record the pattern (all lights off vs. few faulty) without sharing faces online.'
    ],
    cooperation: [
      'Check if neighboring streets face the same problem and submit a joint report.',
      'Encourage local shops and residents to keep entrances lit during peak hours.'
    ]
  },
  default: {
    safety: [
      'Prioritize your physical safety before documenting any civic issue.',
      'Avoid confrontations; step away if a situation begins to escalate.'
    ],
    awareness: [
      'Read basic civic guidelines for your city from official portals.',
      'Distinguish between personal inconvenience and shared public risk.'
    ],
    cooperation: [
      'Join or form local citizen groups focusing on solutions, not complaints.',
      'Share learnings with neighbors so they can report responsibly too.'
    ]
  }
};

function LoginPanel({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username.trim(), password);
  };

  return (
    <div className="cc-shell">
      <div className="cc-login-card">
        <div className="cc-login-header">
          <h1 className="cc-brand">CivicConnect</h1>
          <p className="cc-tagline">
            A citizen-driven public issue awareness and action desk.
          </p>
        </div>
        <form className="cc-login-form" onSubmit={handleSubmit}>
          <div className="cc-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              autoComplete="username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g., citizen"
            />
          </div>
          <div className="cc-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && <div className="cc-login-error">{error}</div>}
          <button type="submit" className="cc-button-primary">
            Enter CivicConnect
          </button>
        </form>
        <div className="cc-login-note">
          <p>
            Demo access: <span>citizen / connect123</span>
          </p>
          <p>
            No real authentication or data is used. This is a mock civic
            interface for learning purposes.
          </p>
        </div>
      </div>
    </div>
  );
}

function AwarenessSection({ selectedId, onSelect, onSeeMoreIssues }) {
  const selected =
    awarenessIssues.find((issue) => issue.id === selectedId) ||
    awarenessIssues[0];

  return (
    <section className="cc-section cc-section-awareness">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 1</span> Civic Awareness Engine
        </h2>
        <p>
          Understand the issue before you complain. Clear language, no legal
          jargon.
        </p>
      </header>
      <div className="cc-section-body cc-awareness-layout">
        <div className="cc-awareness-list">
          {awarenessIssues.map((issue) => (
            <button
              key={issue.id}
              type="button"
              className={
                'cc-awareness-item' +
                (issue.id === selected.id ? ' cc-awareness-item--active' : '')
              }
              onClick={() => onSelect(issue.id)}
            >
              <div className="cc-pill">{issue.category}</div>
              <h3>{issue.title}</h3>
              <p>{issue.explanation.slice(0, 110)}...</p>
            </button>
          ))}
        </div>
        <article className="cc-awareness-detail">
          <h3>{selected.title}</h3>
          <p className="cc-muted-line">
            <span className="cc-label">Responsible authority:</span>{' '}
            {selected.authority}
          </p>
          <p className="cc-muted-line">
            <span className="cc-label">Is this a civic violation?</span>{' '}
            <span className={selected.isViolation ? 'cc-yes' : 'cc-no'}>
              {selected.isViolation
                ? 'Often yes, when persistent'
                : 'Not always – context matters'}
            </span>
          </p>
          <p className="cc-explanation">{selected.explanation}</p>
          <div className="cc-grid-two">
            <div>
              <h4>Rights</h4>
              <p>{selected.rights}</p>
            </div>
            <div>
              <h4>Duties</h4>
              <p>{selected.duties}</p>
            </div>
          </div>
          <div className="cc-steps">
            <h4>Before you report</h4>
            <ol>
              {selected.citizenSteps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </article>
      </div>

      <div className="cc-cta-row cc-cta-row--in-section">
        <button
          type="button"
          className="cc-button-secondary"
          onClick={onSeeMoreIssues}
        >
          See More Issues
        </button>
      </div>
    </section>
  );
}

function PrioritizationSection({
  issues,
  onSelectIssue,
  selectedIssueId,
  onSeeTopIssues
}) {
  const sorted = [...issues].sort((a, b) => b.upvotes - a.upvotes);
  const selected =
    sorted.find((issue) => issue.id === selectedIssueId) || sorted[0];
  const insights = selected ? getIssueInsights(selected) : null;

  return (
    <section className="cc-section cc-section-prioritization">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 2</span> Community Prioritization
          Desk
        </h2>
        <p>
          Issues surface based on collective support, not just first-come
          reports.
        </p>
      </header>
      <div className="cc-section-body cc-prioritization-layout">
        <div className="cc-issue-feed">
          {sorted.map((issue) => (
            <button
              key={issue.id}
              type="button"
              className={
                'cc-issue-card' +
                (issue.id === selected.id ? ' cc-issue-card--active' : '')
              }
              onClick={() => onSelectIssue(issue.id)}
            >
              <div className="cc-issue-meta">
                <span className="cc-pill cc-pill--soft">{issue.category}</span>
                <span className="cc-pill cc-pill--badge">
                  {issue.upvotes} supporting
                </span>
              </div>
              <h3>{issue.title}</h3>
              <p className="cc-location">{issue.location}</p>
              <p className="cc-small-line">
                Severity: <strong>{issue.severity}</strong> · Urgency:{' '}
                <strong>{issue.urgency}</strong> · Waiting:{' '}
                <strong>{issue.ageDays} days</strong>
              </p>
            </button>
          ))}
        </div>
        <aside className="cc-issue-sidebar">
          <h3>Why this matters</h3>
          {selected && insights && (
            <>
              <p className="cc-muted-line">
                <span className="cc-label">Selected issue:</span>{' '}
                <span className="cc-highlight">{selected.title}</span>
              </p>

              <p className="cc-muted-line">
                <span className="cc-label">Why gaining support:</span>{' '}
                {insights.gainingSupport}
              </p>

              <p className="cc-muted-line">
                <span className="cc-label">Impact summary:</span> {insights.impact}
              </p>

              <p className="cc-muted-line">
                <span className="cc-label">Severity interpretation:</span>{' '}
                {insights.severity}
              </p>

              <p className="cc-muted-line">
                <span className="cc-label">Waiting time:</span> {insights.waiting}
              </p>

              <div className="cc-inline-note">
                <p>
                  <span className="cc-label">Data insight:</span> {insights.data}
                </p>
              </div>
            </>
          )}
        </aside>
      </div>

      <div className="cc-cta-row cc-cta-row--in-section">
        <button
          type="button"
          className="cc-button-secondary"
          onClick={onSeeTopIssues}
        >
          See Top 10 Issues
        </button>
      </div>
    </section>
  );
}

function DashboardSection() {
  const resolutionRate = Math.round(
    (mockDashboard.resolvedIssues / mockDashboard.totalIssues) * 100
  );

  return (
    <section className="cc-section cc-section-dashboard">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 3</span> Civic Impact Dashboard
        </h2>
        <p>Simulated trends to make civic work visible, not invisible.</p>
      </header>
      <div className="cc-section-body cc-dashboard-layout">
        <div className="cc-kpis">
          <div className="cc-kpi-card">
            <span className="cc-kpi-label">Total issues logged</span>
            <span className="cc-kpi-value">{mockDashboard.totalIssues}</span>
          </div>
          <div className="cc-kpi-card">
            <span className="cc-kpi-label">Resolved so far</span>
            <span className="cc-kpi-value">
              {mockDashboard.resolvedIssues}{' '}
              <span className="cc-kpi-sub">({resolutionRate}% rate)</span>
            </span>
          </div>
          <div className="cc-kpi-card">
            <span className="cc-kpi-label">Average resolution time</span>
            <span className="cc-kpi-value">
              {mockDashboard.avgResolutionDays}{' '}
              <span className="cc-kpi-sub">days</span>
            </span>
          </div>
        </div>
        <div className="cc-dashboard-panels">
          <div className="cc-panel">
            <h3>Most common issue categories</h3>
            <div className="cc-bar-list">
              {mockDashboard.commonCategories.map((item) => (
                <div key={item.label} className="cc-bar-row">
                  <span className="cc-bar-label">{item.label}</span>
                  <div className="cc-bar-track">
                    <div
                      className="cc-bar-fill"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <span className="cc-bar-value">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="cc-panel">
            <h3>Areas with frequent reports</h3>
            <ul className="cc-area-list">
              {mockDashboard.frequentAreas.map((item) => (
                <li key={item.area}>
                  <div className="cc-area-main">
                    <span>{item.area}</span>
                    <span className="cc-area-count">{item.count}</span>
                  </div>
                  <p className="cc-area-note">
                    Indicates recurring structural issues rather than one-off
                    complaints.
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnonymousReportingSection({ onNavigateReport }) {
  return (
    <section className="cc-section cc-section-anonymous">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 4</span> Anonymous &amp; Ethical
          Reporting
        </h2>
        <p>
          Encourage safe reporting without turning citizens into vigilantes or
          judges.
        </p>
      </header>
      <div className="cc-section-body cc-anonymous-stack">
        <p>
          Many citizens stay silent because they fear backlash from neighbors,
          landlords, or local groups. CivicConnect imagines a space where your
          concern can travel without your name needing to.
        </p>
        <ul className="cc-key-points">
          <li>
            <span className="cc-dot" /> Your identity can remain hidden from
            public view.
          </li>
          <li>
            <span className="cc-dot" /> Reports focus on places, patterns, and
            systems — not individuals.
          </li>
          <li>
            <span className="cc-dot" /> The platform does not support harassment,
            naming, or shaming.
          </li>
        </ul>
        <div className="cc-inline-note cc-inline-note--narrow">
          <p>
            This demo does not send real data. It simply illustrates how ethical
            civic tools can be designed with safety in mind.
          </p>
        </div>
        <div className="cc-cta-row">
          <button
            type="button"
            className="cc-button-secondary"
            onClick={onNavigateReport}
          >
            Proceed to Anonymous Reporting
          </button>
        </div>
      </div>
    </section>
  );
}

function ActionSuggestionsSection() {
  const [category, setCategory] = useState('Road Safety');
  const config = actionSuggestions[category] || actionSuggestions.default;

  const categories = ['Road Safety', 'Sanitation', 'Public Lighting', 'Other'];

  return (
    <section className="cc-section cc-section-actions">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 5</span> Civic Action Suggestions
        </h2>
        <p>Practical, non-enforcement steps you can take right now.</p>
      </header>
      <div className="cc-section-body cc-actions-layout">
        <aside className="cc-actions-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                'cc-tab' + (cat === category ? ' cc-tab--active' : '')
              }
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <p className="cc-tab-note">
            These are <strong>suggestions</strong>, not directives. Always align
            with local laws and your own safety.
          </p>
        </aside>
        <div className="cc-actions-columns">
          <div className="cc-actions-column">
            <h3>Immediate safety</h3>
            <ul>
              {config.safety.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cc-actions-column">
            <h3>Awareness & neighbors</h3>
            <ul>
              {config.awareness.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cc-actions-column">
            <h3>Community cooperation</h3>
            <ul>
              {config.cooperation.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppreciationBoardSection({ onNavigateAppreciate }) {
  return (
    <section className="cc-section cc-section-appreciation">
      <header className="cc-section-header">
        <h2>
          <span className="cc-usp-tag">USP 6</span> Civic Appreciation Board
        </h2>
        <p>
          Highlight positive civic action to balance complaints with gratitude.
        </p>
      </header>
      <div className="cc-section-body">
        <div className="cc-appreciation-list">
          {appreciationEntries.map((entry) => (
            <div key={entry.id} className="cc-appreciation-card">
              <div className="cc-appreciation-header">
                <h3>{entry.name}</h3>
                <p className="cc-muted-line">{entry.role}</p>
              </div>
              <p className="cc-appreciation-note">{entry.note}</p>
            </div>
          ))}
        </div>
        <div className="cc-cta-row">
          <button
            type="button"
            className="cc-button-secondary"
            onClick={onNavigateAppreciate}
          >
            Appreciate a Civic Worker
          </button>
        </div>
      </div>
    </section>
  );
}

function CivicAwarenessExtendedPage({ onBack, onRaiseComplaint }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(extendedAwarenessIssues[0]?.id);

  const normalized = query.trim().toLowerCase();
  const filtered = extendedAwarenessIssues.filter((issue) =>
    issue.title.toLowerCase().includes(normalized)
  );

  const selected =
    extendedAwarenessIssues.find((issue) => issue.id === selectedId) ||
    extendedAwarenessIssues[0];

  const stats = selected?.stats || {
    complaintsShare: 10,
    resolutionRate: 60,
    severityIndex: 70
  };

  const chartSegments = [
    {
      label: 'Share of similar complaints',
      value: stats.complaintsShare,
      color: 'rgba(45, 74, 58, 0.85)'
    },
    {
      label: 'Resolution ratio',
      value: stats.resolutionRate,
      color: 'rgba(138, 86, 52, 0.75)'
    },
    {
      label: 'Severity distribution',
      value: Math.max(0, 100 - stats.complaintsShare - stats.resolutionRate),
      color: 'rgba(216, 194, 170, 0.95)'
    }
  ];

  return (
    <div className="cc-shell">
      <div className="cc-content-wrapper">
        <div className="cc-subpage">
          <div className="cc-subpage-header">
            <div className="cc-subpage-actions">
              <button
                type="button"
                className="cc-button-secondary"
                onClick={onBack}
              >
                ← Back to Home
              </button>
            </div>
            <h1>Civic Awareness – Extended Issues</h1>
            <p>
              Select an issue to view structured details, civic interpretation,
              and a subtle data snapshot.
            </p>
          </div>

          <div className="cc-section cc-awareness-extended-shell">
            <div className="cc-awareness-selector">
              <div className="cc-selector-header">
                <h3 className="cc-selector-title">Select an issue</h3>
                <p className="cc-selector-subtitle">
                  Type to filter, then choose from the list.
                </p>
              </div>

              <div className="cc-select">
                <button
                  type="button"
                  className="cc-select-trigger"
                  onClick={() => setIsOpen((v) => !v)}
                >
                  <span className="cc-select-trigger-main">
                    <span className="cc-pill cc-pill--soft">
                      {selected?.category}
                    </span>
                    <span className="cc-select-trigger-text">
                      {selected?.title}
                    </span>
                  </span>
                  <span className="cc-select-caret" aria-hidden="true">
                    ▾
                  </span>
                </button>

                {isOpen && (
                  <div className="cc-select-panel">
                    <div className="cc-field cc-field--compact">
                      <label htmlFor="issueSearch">Search issues</label>
                      <input
                        id="issueSearch"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Type to filter by issue name…"
                      />
                    </div>

                    <div className="cc-select-list" role="listbox">
                      {filtered.length === 0 ? (
                        <div className="cc-select-empty">
                          No matches. Try a different phrase.
                        </div>
                      ) : (
                        filtered.map((issue) => (
                          <button
                            key={issue.id}
                            type="button"
                            className={
                              'cc-select-item' +
                              (issue.id === selectedId ? ' cc-select-item--active' : '')
                            }
                            onClick={() => {
                              setSelectedId(issue.id);
                              setIsOpen(false);
                            }}
                          >
                            <span className="cc-pill cc-pill--soft">
                              {issue.category}
                            </span>
                            <span className="cc-select-item-text">{issue.title}</span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {selected && (
              <article className="cc-awareness-detail-card">
                <header className="cc-awareness-detail-header">
                  <div className="cc-awareness-detail-title">
                    <span className="cc-pill">{selected.category}</span>
                    <h2>{selected.title}</h2>
                    <p className="cc-muted-line">
                      <span className="cc-label">Responsible authority:</span>{' '}
                      {selected.authority}
                    </p>
                  </div>
                </header>

                <div className="cc-awareness-detail-grid">
                  <div className="cc-awareness-detail-copy">
                    <h4>Full description</h4>
                    <p className="cc-explanation">{selected.explanation}</p>

                    <h4>Civic impact</h4>
                    <p>{selected.civicImpact}</p>

                    <h4>When it qualifies as a violation</h4>
                    <p className="cc-muted-line">
                      <span className="cc-label">Interpretation:</span>{' '}
                      <span className={selected.isViolation ? 'cc-yes' : 'cc-no'}>
                        {selected.isViolation
                          ? 'Often yes, when persistent'
                          : 'Not always – context matters'}
                      </span>
                    </p>
                    <p>{selected.violationCriteria}</p>

                    <div className="cc-grid-two">
                      <div>
                        <h4>Rights</h4>
                        <p>{selected.rights}</p>
                      </div>
                      <div>
                        <h4>Duties</h4>
                        <p>{selected.duties}</p>
                      </div>
                    </div>

                    <div className="cc-steps">
                      <h4>Suggested actions</h4>
                      <ol>
                        {selected.citizenSteps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <aside className="cc-awareness-data">
                    <h4>Visual data snapshot</h4>
                    <p className="cc-muted-line">
                      A subtle, mock distribution to support structured civic
                      discussion (not real data).
                    </p>
                    <PieChart
                      segments={chartSegments}
                      centerLabel="Issue mix"
                    />
                  </aside>
                </div>

                <div className="cc-cta-row cc-cta-row--in-section">
                  <button
                    type="button"
                    className="cc-button-primary"
                    onClick={() => onRaiseComplaint(selected.id)}
                  >
                    Raise a Complaint
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplaintSubmissionPage({ onBack, issue }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/send-complaint',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            address,
            issueType: issue?.title || 'Unknown issue',
            description
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus(data?.message || 'Failed to send complaint.');
        return;
      }

      setStatus(data?.message || 'Complaint sent successfully');
      setName('');
      setAddress('');
      setEmail('');
      setDescription('');
    } catch (err) {
      setStatus('Failed to send complaint. Please try again.');
    }
  };

  return (
    <div className="cc-shell">
      <div className="cc-content-wrapper">
        <div className="cc-subpage">
          <div className="cc-subpage-header">
            <div className="cc-subpage-actions">
              <button
                type="button"
                className="cc-button-secondary"
                onClick={onBack}
              >
                ← Back to Civic Awareness
              </button>
            </div>
            <h1>Complaint Submission</h1>
            <p>
              A guided, mock submission flow. This demo does not send real data.
            </p>
          </div>

          <div className="cc-form-card">
            <form onSubmit={handleSubmit} className="cc-form-grid">
              <div className="cc-field">
                <label>Selected issue (readonly)</label>
                <input type="text" value={issue?.title || ''} readOnly />
              </div>

              <div className="cc-field">
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="cc-field">
                <label>Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Area / street (avoid sensitive details)"
                  required
                />
              </div>

              <div className="cc-field">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="cc-field">
                <label>Description of the issue faced</label>
                <textarea
                  rows="5"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you observed (what/when/how often)."
                  required
                />
              </div>

              <div className="cc-form-actions">
                <button type="submit" className="cc-button-primary">
                  Send Report
                </button>
                <button
                  type="button"
                  className="cc-button-secondary"
                  onClick={onBack}
                >
                  Cancel
                </button>
              </div>

              {status && <p className="cc-status-line">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopCommunityIssuesPage({ onBack, issues }) {
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' = Most Supported First (default), 'asc' = Least Supported First
  const [supportDelta, setSupportDelta] = useState({}); // id -> extra support count (mock)

  const getDisplayCount = (issue) =>
    issue.upvotes + (supportDelta[issue.id] || 0);

  const topTen = [...issues]
    .map((issue) => ({ ...issue, displayCount: getDisplayCount(issue) }))
    .sort((a, b) => b.displayCount - a.displayCount)
    .slice(0, 10);

  const sorted =
    sortOrder === 'asc'
      ? [...topTen].reverse()
      : topTen;

  const handleSupport = (id) => {
    setSupportDelta((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div className="cc-shell">
      <div className="cc-content-wrapper">
        <div className="cc-subpage">
          <div className="cc-subpage-header">
            <div className="cc-subpage-actions">
              <button
                type="button"
                className="cc-button-secondary"
                onClick={onBack}
              >
                ← Back to Home
              </button>
            </div>
            <h1>Top Community Supported Issues</h1>
            <p>
              Top issues ranked by community support (mock data). Sort order and
              support counts update the list; &quot;Support Issue&quot; adds a
              local mock vote.
            </p>
          </div>

          <div className="cc-top-issues-sort">
            <label htmlFor="sortOrder" className="cc-sort-label">
              Sort by support count
            </label>
            <select
              id="sortOrder"
              className="cc-sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="desc">Descending (Most Supported First)</option>
              <option value="asc">Ascending (Least Supported First)</option>
            </select>
          </div>

          <div className="cc-top-issues-grid">
            {sorted.map((issue) => {
              const count = getDisplayCount(issue);
              return (
                <div
                  key={issue.id}
                  className="cc-issue-card cc-issue-card--top10 cc-card-static"
                >
                  <div className="cc-issue-meta">
                    <span className="cc-pill cc-pill--soft">
                      {issue.category}
                    </span>
                    <span className="cc-pill cc-pill--badge cc-pill--prominent">
                      {count} supporting
                    </span>
                  </div>
                  <h3>{issue.title}</h3>
                  {issue.gist && (
                    <p className="cc-issue-gist">{issue.gist}</p>
                  )}
                  {issue.whoIsAffected && (
                    <p className="cc-muted-line">
                      <span className="cc-label">Who is affected:</span>{' '}
                      {issue.whoIsAffected}
                    </p>
                  )}
                  {issue.department && (
                    <p className="cc-muted-line">
                      <span className="cc-label">Department:</span>{' '}
                      {issue.department}
                    </p>
                  )}
                  <p className="cc-location">{issue.location}</p>
                  <p className="cc-small-line">
                    Severity: <strong>{issue.severity}</strong> · Urgency:{' '}
                    <strong>{issue.urgency}</strong> · Waiting:{' '}
                    <strong>{issue.ageDays} days</strong>
                  </p>
                  <div className="cc-issue-card-actions">
                    <button
                      type="button"
                      className="cc-button-primary cc-button-support"
                      onClick={() => handleSupport(issue.id)}
                    >
                      Support Issue
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function MainLayout({
  onLogout,
  onNavigateReport,
  onNavigateAppreciate,
  onNavigateAwarenessExtended,
  onNavigateTopCommunity
}) {
  const [selectedAwarenessId, setSelectedAwarenessId] = useState(
    awarenessIssues[0]?.id
  );
  const [selectedIssueId, setSelectedIssueId] = useState(
    homePrioritizationIssues[0]?.id
  );

  return (
    <div className="cc-shell">
      <header className="cc-top-strip">
        <div className="cc-content-wrapper">
          <div className="cc-top-brand">
            <span className="cc-top-title">CivicConnect</span>
            <span className="cc-top-subtitle">
              Citizen-led public issue awareness &amp; action desk
            </span>
          </div>
          <div className="cc-top-meta">
            <span className="cc-demo-pill">Demo city edition</span>
            <button type="button" className="cc-logout" onClick={onLogout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="cc-content-wrapper">
        <main className="cc-main-grid" aria-label="CivicConnect editorial layout">
          <div className="cc-main-column cc-main-column--wide">
            <AwarenessSection
              selectedId={selectedAwarenessId}
              onSelect={setSelectedAwarenessId}
              onSeeMoreIssues={onNavigateAwarenessExtended}
            />
            <PrioritizationSection
              issues={homePrioritizationIssues}
              onSelectIssue={setSelectedIssueId}
              selectedIssueId={selectedIssueId}
              onSeeTopIssues={onNavigateTopCommunity}
            />
          </div>
          <div className="cc-main-column cc-main-column--narrow">
            <DashboardSection />
            <AnonymousReportingSection onNavigateReport={onNavigateReport} />
          </div>
        </main>

        <div className="cc-duo-grid">
          <ActionSuggestionsSection />
          <AppreciationBoardSection
            onNavigateAppreciate={onNavigateAppreciate}
          />
        </div>

        <footer className="cc-footer">
          <p>
            CivicConnect is a conceptual, front-end only prototype for citizen
            awareness and responsible civic engagement.
          </p>
        </footer>
      </div>
    </div>
  );
}

function ReportPage({ onBack }) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Submitted as a mock report. No data was stored.');
    setTitle('');
    setLocation('');
    setDetails('');
  };

  return (
    <div className="cc-shell">
      <div className="cc-content-wrapper">
        <div className="cc-subpage">
          <div className="cc-subpage-header">
            <button className="cc-back-link" onClick={onBack}>
              ← Back to main page
            </button>
            <h1>Anonymous &amp; Ethical Reporting</h1>
            <p>
              Share issues safely. We never ask for personal identifiers, and we
              discourage naming or shaming individuals.
            </p>
          </div>
          <div className="cc-form-card">
            <form onSubmit={handleSubmit} className="cc-form-grid">
              <div className="cc-field">
                <label>Report title (without names)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Repeated dumping of waste near school gate"
                  required
                />
              </div>
              <div className="cc-field">
                <label>Location or landmark</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Describe the area, not private addresses"
                  required
                />
              </div>
              <div className="cc-field">
                <label>Describe what you observe</label>
                <textarea
                  rows="5"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Focus on facts: what, when, how often. Avoid faces, vehicle numbers, or personal details."
                  required
                />
              </div>
              <div className="cc-ethics-reminder">
                <h4>Ethical usage reminder</h4>
                <p>
                  CivicConnect does <strong>not</strong> promote punishment,
                  harassment, or public shaming. Keep reports factual and free of
                  personal identifiers.
                </p>
              </div>
              <div className="cc-form-actions">
                <button type="submit" className="cc-button-primary">
                  Submit anonymously (demo only)
                </button>
                <button
                  type="button"
                  className="cc-button-secondary"
                  onClick={onBack}
                >
                  Cancel
                </button>
              </div>
              {status && <p className="cc-status-line">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppreciatePage({ onBack }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Appreciation posted (mock). No data was stored.');
    setName('');
    setRole('');
    setNote('');
  };

  return (
    <div className="cc-shell">
      <div className="cc-content-wrapper">
        <div className="cc-subpage">
          <div className="cc-subpage-header">
            <button className="cc-back-link" onClick={onBack}>
              ← Back to main page
            </button>
            <h1>Civic Appreciation Board</h1>
            <p>
              Celebrate civil servants and workers who make cities better. Keep
              messages respectful, concise, and impact-focused.
            </p>
          </div>
          <div className="cc-form-card">
            <form onSubmit={handleSubmit} className="cc-form-grid">
              <div className="cc-field">
                <label>Person / team name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Anita Desai"
                  required
                />
              </div>
              <div className="cc-field">
                <label>Role / department</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Ward Officer – Sanitation"
                  required
                />
              </div>
              <div className="cc-field">
                <label>Appreciation message</label>
                <textarea
                  rows="5"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Describe what they did and the positive impact."
                  required
                />
              </div>
              <div className="cc-form-actions">
                <button type="submit" className="cc-button-primary">
                  Post appreciation (demo only)
                </button>
                <button
                  type="button"
                  className="cc-button-secondary"
                  onClick={onBack}
                >
                  Cancel
                </button>
              </div>
              {status && <p className="cc-status-line">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplaintRouteWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const issueId = location.state?.issueId;
  const issue =
    extendedAwarenessIssues.find((item) => item.id === issueId) ||
    extendedAwarenessIssues[0];

  return (
    <ComplaintSubmissionPage
      issue={issue}
      onBack={() => navigate('/awareness')}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleLogin = (username, password) => {
    if (username === MOCK_USERNAME && password === MOCK_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      navigate('/');
    } else {
      setAuthError('The credentials do not match this demo account.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthError('');
    navigate('/');
  };

  if (!isAuthenticated) {
    return <LoginPanel onLogin={handleLogin} error={authError} />;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout
            onLogout={handleLogout}
            onNavigateReport={() => navigate('/report')}
            onNavigateAppreciate={() => navigate('/appreciate')}
            onNavigateAwarenessExtended={() => navigate('/awareness')}
            onNavigateTopCommunity={() => navigate('/top-issues')}
          />
        }
      />
      <Route
        path="/report"
        element={<ReportPage onBack={() => navigate('/')} />}
      />
      <Route
        path="/appreciate"
        element={<AppreciatePage onBack={() => navigate('/')} />}
      />
      <Route
        path="/awareness"
        element={
          <CivicAwarenessExtendedPage
            onBack={() => navigate('/')}
            onRaiseComplaint={(issueId) =>
              navigate('/complaint', { state: { issueId } })
            }
          />
        }
      />
      <Route
        path="/top-issues"
        element={
          <TopCommunityIssuesPage
            onBack={() => navigate('/')}
            issues={communityIssuesAll}
          />
        }
      />
      <Route path="/complaint" element={<ComplaintRouteWrapper />} />
    </Routes>
  );
}

export default App;