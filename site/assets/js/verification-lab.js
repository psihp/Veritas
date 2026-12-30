const SPECIMENS = {
  behavioral: {
    routingText: 'Queue: Cleared initial triage — routed to blind, randomized paid technical review (3–4 independent reviewers).',
    badgeClass: 'status-badge--pass',
    badgeLabel: 'PASS · CHAIN INTACT',
    checks: [
      {
        stage: 'Stage 01 · Preregistration SHA-256',
        detail: 'Analysis script digest matches timestamped commitment logged 114 days before data unlock.',
        status: 'PASS',
        cls: 'status-badge--pass'
      },
      {
        stage: 'Stage 02 · Hardware Sensor & C2PA Check',
        detail: 'Automated behavioral event log signed by TPM key; no synthetic pixel watermarks detected.',
        status: 'PASS',
        cls: 'status-badge--pass'
      },
      {
        stage: 'Stage 03 · Statistical & Image Forensics',
        detail: '14/14 reported test statistics reproduce p-values within rounding tolerance; zero cloned panels.',
        status: 'PASS',
        cls: 'status-badge--pass'
      },
      {
        stage: 'Stage 04 · Transparency Log & Bounty',
        detail: 'Merkle leaf appended (#84102); open container eligible for reproducibility badge bonus.',
        status: 'PASS',
        cls: 'status-badge--pass'
      }
    ],
    manifest: {
      '@context': 'https://veritas-spec.example/ns/audit/v0.3',
      specimen_id: 'VRT-2026-SYNTH-001',
      title: 'Automated foraging latency under shifted reward variance',
      notice: 'Synthetic demonstration record — not an actual submission',
      preregistration: {
        sha256: 'e3b0c442...a91f48b2',
        committed_before_collection: true
      },
      provenance: {
        c2pa_signature: 'valid',
        hardware_attestation: 'sensor-bus-ed25519-ok',
        watermark_conflict: false
      },
      forensics: {
        statcheck_mismatches: 0,
        grim_inconsistencies: 0,
        image_clone_regions: 0
      },
      merkle_log_index: 84102,
      routing_outcome: 'ADVANCE_TO_PAID_REVIEW'
    }
  },
  microscopy: {
    routingText: 'Queue: HALT automated progression. Editorial integrity officer requests raw instrument TIFFs.',
    badgeClass: 'status-badge--halt',
    badgeLabel: 'HALT · CLASH DETECTED',
    checks: [
      {
        stage: 'Stage 01 · Preregistration SHA-256',
        detail: 'Protocol hash present, but Figure 3B omitted from raw archive manifest index.',
        status: 'REVIEW',
        cls: 'status-badge--review'
      },
      {
        stage: 'Stage 02 · Cross-Layer C2PA vs. Watermark',
        detail: 'Integrity Clash: valid human-edit C2PA manifest wraps Fig. 3B carrying synthetic-origin pixel watermark.',
        status: 'HALT',
        cls: 'status-badge--halt'
      },
      {
        stage: 'Stage 03 · Statistical & Image Forensics',
        detail: 'Noise residual kurtosis diverges 4.1 SD from sister control micrographs in same batch.',
        status: 'HALT',
        cls: 'status-badge--halt'
      },
      {
        stage: 'Stage 04 · Transparency Log & Escrow',
        detail: 'Private pre-review hold logged; no public accusation posted pending human inspection & author reply.',
        status: 'HALT',
        cls: 'status-badge--halt'
      }
    ],
    manifest: {
      '@context': 'https://veritas-spec.example/ns/audit/v0.3',
      specimen_id: 'VRT-2026-SYNTH-002',
      title: 'Confocal synaptic marker density (Figure 3B sample)',
      notice: 'Synthetic demonstration record — illustrates C2PA metadata washing',
      preregistration: {
        sha256: '7c9a120f...51d3e904',
        raw_archive_complete: false
      },
      provenance: {
        c2pa_signature: 'valid_but_metadata_only',
        declared_action: 'human_crop_and_levels',
        pixel_watermark_detector: 'synthetic_origin_positive',
        integrity_clash: true
      },
      forensics: {
        noise_residual_zscore: 4.1,
        missing_raw_source: ['fig3b_raw.ome.tiff']
      },
      routing_outcome: 'HOLD_FOR_HUMAN_INTEGRITY_REVIEW'
    }
  },
  clinical: {
    routingText: 'Queue: Soft-hold for author clarification & data table patch prior to external peer review.',
    badgeClass: 'status-badge--review',
    badgeLabel: 'REVIEW · MATH FLAG',
    checks: [
      {
        stage: 'Stage 01 · Preregistration SHA-256',
        detail: 'Trial protocol digest verified; secondary endpoint table added in amendment v1.2.',
        status: 'PASS',
        cls: 'status-badge--pass'
      },
      {
        stage: 'Stage 02 · Hardware Sensor & C2PA Check',
        detail: 'Vector charts generated directly from CSV; no bitmap provenance conflict detected.',
        status: 'PASS',
        cls: 'status-badge--pass'
      },
      {
        stage: 'Stage 03 · GRIM / SPRITE Granularity Check',
        detail: 'Table 2 reports mean 4.37 for n = 23 integer scale items (impossible fraction; possible rounding or typo).',
        status: 'REVIEW',
        cls: 'status-badge--review'
      },
      {
        stage: 'Stage 04 · Transparency Log & Sidecar',
        detail: 'Author invited to attach corrected integer denominator or anonymized raw CSV before review.',
        status: 'REVIEW',
        cls: 'status-badge--review'
      }
    ],
    manifest: {
      '@context': 'https://veritas-spec.example/ns/audit/v0.3',
      specimen_id: 'VRT-2026-SYNTH-003',
      title: 'Sleep-quality cohort survey table granularity audit',
      notice: 'Synthetic demonstration record — non-fraud arithmetic screening',
      preregistration: {
        sha256: '4b88d1e2...920c44ab',
        amendments_logged: 1
      },
      provenance: {
        c2pa_signature: 'not_applicable_tabular',
        watermark_conflict: false
      },
      forensics: {
        grim_check: {
          table: 'Table 2, Arm B',
          reported_mean: 4.37,
          reported_n: 23,
          nearest_valid_means: [4.35, 4.39]
        },
        intent_assumption: 'do_not_infer_misconduct'
      },
      routing_outcome: 'REQUEST_AUTHOR_CLARIFICATION'
    }
  }
};

const specButtons = document.querySelectorAll('[data-specimen]');
const checksList = document.getElementById('specimen-checks');
const jsonReadout = document.getElementById('specimen-json');
const routingDecision = document.getElementById('routing-decision');
const routingBadge = document.getElementById('routing-badge');

function renderSpecimen(key) {
  const item = SPECIMENS[key];
  if (!item) return;

  checksList.replaceChildren();
  item.checks.forEach((chk) => {
    const li = document.createElement('li');
    li.className = 'check-list__item';

    const left = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'check-list__stage';
    title.textContent = chk.stage;
    const detail = document.createElement('div');
    detail.className = 'check-list__detail';
    detail.textContent = chk.detail;
    left.append(title, detail);

    const badge = document.createElement('span');
    badge.className = `status-badge ${chk.cls}`;
    badge.textContent = chk.status;

    li.append(left, badge);
    checksList.appendChild(li);
  });

  routingDecision.textContent = item.routingText;
  routingBadge.className = `status-badge ${item.badgeClass}`;
  routingBadge.textContent = item.badgeLabel;
  jsonReadout.textContent = JSON.stringify(item.manifest, null, 2);
}

specButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.specimen;
    specButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    renderSpecimen(key);
  });
});

renderSpecimen('behavioral');

// DIY Scientific Hardware & Calibration Kits explorer
const KIT_SPECS = {
  thermal: {
    rubric: 'Track 01 · Thermal Assay Planning Spec [Proposal]',
    title: 'ESP32 + Peltier Hot/Cold Thermal Plate Kit',
    summary:
      'Open benchtop thermal stimulus plate driven by an ESP32 microcontroller, bidirectional H-bridge PWM stage, Peltier thermoelectric modules, and closed-loop RTD/thermistor PID sensing—paired with open firmware that logs setpoint versus measured surface temperature traces.',
    license:
      'Planned documentation: CERN-OHL v2 (variant TBD post legal review) + OSHWA BOM/schematic package. Tracked at TODO(verify) #4.',
    items: [
      { stage: 'Controller & Closed-Loop Sensing', detail: 'ESP32 board, precision ADC + RTD/thermistor surface probe feedback loop.', status: 'SPEC', cls: 'status-badge--pass' },
      { stage: 'Thermal Drive & Heatsink', detail: 'H-bridge PWM Peltier modules, bonded aluminum plate & fan interlock.', status: 'SPEC', cls: 'status-badge--pass' },
      { stage: 'Independent Hardware Cutoff', detail: 'Analog thermal fuse & max-duty clamp independent of firmware state.', status: 'SAFETY', cls: 'status-badge--halt' },
      { stage: 'Welfare & Electrical Sign-Off', detail: 'Separate electrical bench check and IACUC/ethics approval required before use.', status: 'GATE', cls: 'status-badge--review' }
    ]
  },
  behavioral: {
    rubric: 'Track 02 · Behavioral Hardware Planning Spec [Proposal]',
    title: 'Modular Mouse-Tracking & Reward Operant Rig',
    summary:
      'Reconfigurable open-frame arena supporting overhead camera tracking mounts, optical beam-break sensors, and modular reward-based operant dispenser ports—controlled by deterministic open capture software that emits signed event timestamps.',
    license:
      'Planned documentation: CAD enclosures, wiring harnesses & firmware under CERN-OHL v2 / OSHWA guidelines. Unrelated lab scripts stay untouched outside this site.',
    items: [
      { stage: 'Modular Arena & Mounts', detail: 'Washable opaque panel kit with rigid overhead optical-tracking rail.', status: 'SPEC', cls: 'status-badge--pass' },
      { stage: 'Operant Reward & Sensor Ports', detail: 'Swap-in IR beam-breaks, nose-poke ports & calibrated liquid/pellet triggers.', status: 'SPEC', cls: 'status-badge--pass' },
      { stage: 'Deterministic Capture Pipeline', detail: 'Hardware TTL timestamps paired with append-only session checksum logs.', status: 'SPEC', cls: 'status-badge--pass' },
      { stage: 'Animal-Welfare Ethics Sign-Off', detail: 'Separated institutional ethics review required prior to live-animal protocols.', status: 'GATE', cls: 'status-badge--review' }
    ]
  },
  calibration: {
    rubric: 'Track 03 · Traceable QC Planning Spec [Proposal]',
    title: 'Calibration, Latency & Repeatability Test Jigs',
    summary:
      'Low-cost validation toolkit enabling independent labs and peer reviewers to verify thermal uniformity, end-to-end sensor-to-log latency, and mechanical dispense repeatability prior to running preregistered experiments.',
    license:
      'Planned documentation: Open test procedures, golden CSV reference traces & CERN-OHL v2 jig files so cross-lab drift is quantifiable.',
    items: [
      { stage: 'Reference Temperature Probes', detail: 'Multi-point surface contact probe matrix checking hot/cold plate uniformity.', status: 'QC', cls: 'status-badge--pass' },
      { stage: 'Timing & Latency Checker', detail: 'Photodiode-to-TTL pulse rig measuring camera and firmware timestamp jitter.', status: 'QC', cls: 'status-badge--pass' },
      { stage: 'Repeatability Test Jigs', detail: 'Cycle-counter fixtures quantifying dispenser variance across 1,000+ actuations.', status: 'QC', cls: 'status-badge--pass' },
      { stage: 'Pre-Run Calibration Hash', detail: 'Outputs JSON calibration certificate linked into Stage 01 manuscript bundle.', status: 'SPEC', cls: 'status-badge--review' }
    ]
  }
};

const kitButtons = document.querySelectorAll('[data-kit]');
const kitRubric = document.getElementById('kit-rubric');
const kitTitle = document.getElementById('kit-title');
const kitSummary = document.getElementById('kit-summary');
const kitLicense = document.getElementById('kit-license');
const kitComponents = document.getElementById('kit-components');

function renderKit(key) {
  const kit = KIT_SPECS[key];
  if (!kit || !kitComponents) return;
  kitRubric.textContent = kit.rubric;
  kitTitle.textContent = kit.title;
  kitSummary.textContent = kit.summary;
  kitLicense.textContent = kit.license;

  kitComponents.replaceChildren();
  kit.items.forEach((entry) => {
    const li = document.createElement('li');
    li.className = 'check-list__item';
    const left = document.createElement('div');
    const st = document.createElement('div');
    st.className = 'check-list__stage';
    st.textContent = entry.stage;
    const dt = document.createElement('div');
    dt.className = 'check-list__detail';
    dt.textContent = entry.detail;
    left.append(st, dt);

    const badge = document.createElement('span');
    badge.className = `status-badge ${entry.cls}`;
    badge.textContent = entry.status;
    li.append(left, badge);
    kitComponents.appendChild(li);
  });
}

kitButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.kit;
    kitButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    renderKit(key);
  });
});

renderKit('thermal');

