<template>
  <svg viewBox="0 0 600 300" class="h-auto w-full" role="img" aria-labelledby="topology-title topology-description" xmlns="http://www.w3.org/2000/svg">
    <title id="topology-title">Core-to-access topology</title>
    <desc id="topology-description">Core chassis distributes traffic to two distribution switches and an FTTH head, which connect to campus access points, PoE edge devices and optical distribution.</desc>

    <g fill="none" stroke="#3976bb" stroke-width="2" stroke-dasharray="4 5">
      <path d="M300 65 105 128M300 65 300 128M300 65 495 128" />
      <path d="M105 166v56M300 166v56M495 166v56" />
    </g>

    <rect x="225" y="18" width="150" height="47" rx="4" fill="#153e70" />
    <text x="300" y="47" fill="#ffffff" font-size="13" font-weight="700" font-family="ui-monospace, monospace" text-anchor="middle">CORE CHASSIS</text>

    <g fill="#ffffff" stroke="#3268a9" stroke-width="2">
      <rect x="30" y="128" width="150" height="38" rx="3" />
      <rect x="225" y="128" width="150" height="38" rx="3" />
      <rect x="420" y="128" width="150" height="38" rx="3" />
    </g>
    <g fill="#17365f" font-size="12" font-weight="600" font-family="ui-monospace, monospace" text-anchor="middle">
      <text x="105" y="151">DIST SWITCH A</text>
      <text x="300" y="151">DIST SWITCH B</text>
      <text x="495" y="151">OLT / FTTH HEAD</text>
    </g>

    <g fill="#ffffff" stroke="#90a7c3" stroke-width="2">
      <rect x="30" y="222" width="150" height="38" rx="3" />
      <rect x="225" y="222" width="150" height="38" rx="3" />
      <rect x="420" y="222" width="150" height="38" rx="3" />
    </g>
    <g fill="#4d6079" font-size="11" font-weight="600" font-family="ui-monospace, monospace" text-anchor="middle">
      <text x="105" y="245">CAMPUS AP</text>
      <text x="300" y="245">PoE EDGE</text>
      <text x="495" y="245">FTTH ODF SPLITS</text>
    </g>
  </svg>
</template>
